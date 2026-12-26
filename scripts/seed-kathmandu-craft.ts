/**
 * Idempotent demo seed for the Kathmandu Craft tenant.
 *
 * Inserts Nepali handicraft catalog data, customers, and 60 days of orders
 * for a single tenant slug. Other tenants are never read for writes or deleted.
 *
 * Usage:
 *   pnpm db:seed:kathmandu
 *   pnpm db:seed:kathmandu -- --slug=kathmandu-craft
 *   TENANT_SLUG=kathmandu-craft pnpm db:seed:kathmandu
 *
 * Requires DATABASE_URL (or SUDO_DATABASE_URL).
 */
import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres-js"
import { and, eq } from "drizzle-orm"
import postgres from "postgres"
import { tenants } from "../src/db/schema/tenants"
import { categories, products } from "../src/db/schema/products"
import { customers } from "../src/db/schema/customers"
import { orders, orderItems } from "../src/db/schema/orders"
import { addZonedDays, startOfZonedDay } from "../src/app/dashboard/_data/date-range"

const SEED_PREFIX = "kc-seed"
const ORDER_PREFIX = "KC-SEED-"

const args = process.argv.slice(2)
const slugArg = args.find((arg) => arg.startsWith("--slug="))?.slice("--slug=".length)
const TENANT_SLUG = slugArg || process.env.TENANT_SLUG || "kathmandu-craft"

type PaymentMethod = "esewa" | "khalti" | "cod"
type SeedOrderStatus = "pending" | "delivered" | "confirmed" | "refunded"
type SeedPaymentStatus = "pending" | "paid" | "refunded"

const LIVE_PAYMENT_STATUSES = new Set<SeedPaymentStatus>(["pending", "paid", "refunded"])

const CATALOG = [
  { slug: `${SEED_PREFIX}-pashmina-shawl`, name: "Himalayan Pashmina Shawl", sku: "KC-PASH-01", price: "8500.00", cost: "4200.00", quantity: 18, category: "textiles", description: "Handwoven pashmina from Kathmandu ateliers, undyed ivory finish." },
  { slug: `${SEED_PREFIX}-dhaka-topi`, name: "Palpali Dhaka Topi", sku: "KC-TOPI-01", price: "1450.00", cost: "620.00", quantity: 7, category: "textiles", description: "Traditional Dhaka weave topi with a structured brim." },
  { slug: `${SEED_PREFIX}-lokta-journal`, name: "Lokta Paper Journal", sku: "KC-LOKT-01", price: "980.00", cost: "310.00", quantity: 24, category: "paper", description: "Handmade lokta journal with deckled edges and cotton binding." },
  { slug: `${SEED_PREFIX}-singing-bowl`, name: "Patan Singing Bowl", sku: "KC-BOWL-01", price: "6200.00", cost: "2800.00", quantity: 5, category: "metal", description: "Seven-metal singing bowl hammered in Patan." },
  { slug: `${SEED_PREFIX}-thangka`, name: "Miniature Thangka Print", sku: "KC-THAN-01", price: "3400.00", cost: "1500.00", quantity: 9, category: "art", description: "Archival print of a Boudha thangka, mounted on cotton." },
  { slug: `${SEED_PREFIX}-felt-bag`, name: "Felt Crossbody Bag", sku: "KC-FELT-01", price: "2100.00", cost: "780.00", quantity: 11, category: "textiles", description: "Hand-felted wool bag with leather strap." },
  { slug: `${SEED_PREFIX}-wood-mask`, name: "Newari Wooden Mask", sku: "KC-MASK-01", price: "4750.00", cost: "1900.00", quantity: 4, category: "wood", description: "Carved mask inspired by Indra Jatra processions." },
  { slug: `${SEED_PREFIX}-rudraksha`, name: "Rudraksha Mala", sku: "KC-MALA-01", price: "1650.00", cost: "540.00", quantity: 32, category: "jewelry", description: "108-bead rudraksha mala with a simple knot finish." },
  { slug: `${SEED_PREFIX}-tea-set`, name: "Ilam Ceramic Tea Set", sku: "KC-TEA-01", price: "3900.00", cost: "1600.00", quantity: 8, category: "ceramic", description: "Stoneware teapot and two cups glazed in mountain green." },
  { slug: `${SEED_PREFIX}-incense`, name: "Herbal Rope Incense", sku: "KC-INC-01", price: "450.00", cost: "140.00", quantity: 40, category: "paper", description: "Hand-rolled herbal incense from Bhaktapur." },
  { slug: `${SEED_PREFIX}-silver-locket`, name: "Silver Prayer Locket", sku: "KC-LOCK-01", price: "5600.00", cost: "3100.00", quantity: 3, category: "jewelry", description: "Sterling locket with a chased lotus motif." },
  { slug: `${SEED_PREFIX}-wool-throw`, name: "Mustang Wool Throw", sku: "KC-THRW-01", price: "7200.00", cost: "3400.00", quantity: 6, category: "textiles", description: "Heavy wool throw woven for high-altitude homes." },
] as const

const CATEGORIES = [
  { slug: `${SEED_PREFIX}-textiles`, name: "Textiles" },
  { slug: `${SEED_PREFIX}-paper`, name: "Paper & Incense" },
  { slug: `${SEED_PREFIX}-metal`, name: "Metalwork" },
  { slug: `${SEED_PREFIX}-art`, name: "Art" },
  { slug: `${SEED_PREFIX}-wood`, name: "Woodwork" },
  { slug: `${SEED_PREFIX}-jewelry`, name: "Jewelry" },
  { slug: `${SEED_PREFIX}-ceramic`, name: "Ceramics" },
] as const

const CUSTOMERS = [
  { email: "anita.shrestha@example.np", firstName: "Anita", lastName: "Shrestha", phone: "9841001001" },
  { email: "bibek.gurung@example.np", firstName: "Bibek", lastName: "Gurung", phone: "9841001002" },
  { email: "chhiring.lama@example.np", firstName: "Chhiring", lastName: "Lama", phone: "9841001003" },
  { email: "deepa.karki@example.np", firstName: "Deepa", lastName: "Karki", phone: "9841001004" },
  { email: "esha.maharjan@example.np", firstName: "Esha", lastName: "Maharjan", phone: "9841001005" },
  { email: "furba.sherpa@example.np", firstName: "Furba", lastName: "Sherpa", phone: "9841001006" },
  { email: "gita.adhikari@example.np", firstName: "Gita", lastName: "Adhikari", phone: "9841001007" },
  { email: "hari.thapa@example.np", firstName: "Hari", lastName: "Thapa", phone: "9841001008" },
] as const

function daysAgoNpt(days: number, hour = 11): Date {
  // Day boundaries follow Asia/Kathmandu via startOfZonedDay.
  const start = addZonedDays(startOfZonedDay(new Date()), -days)
  return new Date(start.getTime() + hour * 60 * 60 * 1000 + 15 * 60 * 1000)
}

function paymentForIndex(index: number): PaymentMethod {
  if (index % 5 === 0) return "cod"
  return index % 2 === 0 ? "esewa" : "khalti"
}

function statusesForIndex(index: number): { status: SeedOrderStatus; paymentStatus: SeedPaymentStatus; method: PaymentMethod } {
  if (index % 9 === 0) {
    return { status: "refunded", paymentStatus: "refunded", method: index % 2 === 0 ? "esewa" : "khalti" }
  }
  if (index % 5 === 0) {
    return { status: "pending", paymentStatus: "pending", method: "cod" }
  }
  if (index % 7 === 0) {
    return { status: "pending", paymentStatus: "pending", method: index % 2 === 0 ? "esewa" : "khalti" }
  }
  if (index % 4 === 0) {
    return { status: "confirmed", paymentStatus: "paid", method: index % 2 === 0 ? "esewa" : "khalti" }
  }
  return { status: "delivered", paymentStatus: "paid", method: paymentForIndex(index) === "cod" ? "esewa" : paymentForIndex(index) }
}

async function main() {
  const connectionString = process.env.SUDO_DATABASE_URL || process.env.DATABASE_URL
  if (!connectionString) {
    console.error("Missing DATABASE_URL or SUDO_DATABASE_URL")
    process.exit(1)
  }

  const client = postgres(connectionString, { max: 1 })
  const db = drizzle(client)

  try {
    const [tenant] = await db.select({
      id: tenants.id,
      name: tenants.name,
      slug: tenants.slug,
      currency: tenants.currency,
    }).from(tenants).where(eq(tenants.slug, TENANT_SLUG)).limit(1)

    if (!tenant) {
      console.error(`Tenant slug "${TENANT_SLUG}" was not found. Seed aborted; no rows were written.`)
      process.exit(1)
    }

    console.log(`Seeding ${tenant.name} (${tenant.slug})`)

    const categoryIds = new Map<string, string>()
    for (const category of CATEGORIES) {
      const [existing] = await db.select({ id: categories.id })
        .from(categories)
        .where(and(eq(categories.tenantId, tenant.id), eq(categories.slug, category.slug)))
        .limit(1)
      if (existing) {
        categoryIds.set(category.slug.replace(`${SEED_PREFIX}-`, ""), existing.id)
        continue
      }
      const [created] = await db.insert(categories).values({
        tenantId: tenant.id,
        name: category.name,
        slug: category.slug,
        description: `${category.name} from Kathmandu Craft`,
      }).returning({ id: categories.id })
      categoryIds.set(category.slug.replace(`${SEED_PREFIX}-`, ""), created.id)
    }

    const productRows: Array<{ id: string; name: string; sku: string; price: string }> = []
    for (const item of CATALOG) {
      const [existing] = await db.select({
        id: products.id,
        name: products.name,
        sku: products.sku,
        price: products.price,
      }).from(products).where(and(eq(products.tenantId, tenant.id), eq(products.slug, item.slug))).limit(1)

      if (existing) {
        productRows.push({ id: existing.id, name: existing.name, sku: existing.sku ?? item.sku, price: existing.price })
        continue
      }

      const [created] = await db.insert(products).values({
        tenantId: tenant.id,
        categoryId: categoryIds.get(item.category) ?? null,
        name: item.name,
        slug: item.slug,
        description: item.description,
        price: item.price,
        costPrice: item.cost,
        sku: item.sku,
        quantity: item.quantity,
        status: "active",
        vendor: "Kathmandu Craft",
        productType: item.category,
      }).returning({ id: products.id, name: products.name, sku: products.sku, price: products.price })
      productRows.push({ id: created.id, name: created.name, sku: created.sku ?? item.sku, price: created.price })
    }

    const customerRows: Array<{ id: string; email: string; name: string }> = []
    for (const person of CUSTOMERS) {
      const [existing] = await db.select({
        id: customers.id,
        email: customers.email,
        firstName: customers.firstName,
        lastName: customers.lastName,
      }).from(customers).where(and(eq(customers.tenantId, tenant.id), eq(customers.email, person.email))).limit(1)

      if (existing) {
        customerRows.push({
          id: existing.id,
          email: existing.email,
          name: `${existing.firstName ?? ""} ${existing.lastName ?? ""}`.trim(),
        })
        continue
      }

      const [created] = await db.insert(customers).values({
        tenantId: tenant.id,
        email: person.email,
        firstName: person.firstName,
        lastName: person.lastName,
        phone: person.phone,
        countryCode: "NP",
        acceptsMarketing: true,
      }).returning({ id: customers.id, email: customers.email })
      customerRows.push({
        id: created.id,
        email: created.email,
        name: `${person.firstName} ${person.lastName}`,
      })
    }

    let createdOrders = 0
    let skippedOrders = 0
    for (let i = 0; i < 36; i++) {
      const orderNumber = `${ORDER_PREFIX}${String(i + 1).padStart(4, "0")}`
      const [existing] = await db.select({ id: orders.id })
        .from(orders)
        .where(and(eq(orders.tenantId, tenant.id), eq(orders.orderNumber, orderNumber)))
        .limit(1)
      if (existing) {
        skippedOrders++
        continue
      }

      const customer = customerRows[i % customerRows.length]
      const product = productRows[i % productRows.length]
      const second = productRows[(i + 3) % productRows.length]
      const qty = (i % 3) + 1
      const lineTotal = (Number(product.price) * qty).toFixed(2)
      const secondTotal = i % 4 === 0 ? Number(second.price).toFixed(2) : "0.00"
      const shipping = i % 2 === 0 ? "150.00" : "0.00"
      const total = (Number(lineTotal) + Number(secondTotal) + Number(shipping)).toFixed(2)
      const { status, paymentStatus, method } = statusesForIndex(i)
      if (!LIVE_PAYMENT_STATUSES.has(paymentStatus)) {
        throw new Error(`Refusing to seed invalid payment_status: ${paymentStatus}`)
      }
      const createdAt = daysAgoNpt(Math.floor((i * 60) / 36), 9 + (i % 8))

      const [order] = await db.insert(orders).values({
        tenantId: tenant.id,
        customerId: customer.id,
        orderNumber,
        status,
        paymentStatus,
        fulfillmentStatus: status === "delivered" || status === "refunded" ? "fulfilled" : "unfulfilled",
        subtotal: (Number(lineTotal) + Number(secondTotal)).toFixed(2),
        shippingTotal: shipping,
        taxTotal: "0.00",
        total,
        currency: tenant.currency || "NPR",
        itemsCount: i % 4 === 0 ? qty + 1 : qty,
        customerEmail: customer.email,
        customerName: customer.name,
        shippingAddress: {
          city: "Kathmandu",
          country: "NP",
          addressLine1: "Jhamsikhel Road",
        },
        metadata: { seed: SEED_PREFIX, paymentMethod: method },
        createdAt,
        updatedAt: createdAt,
      }).returning({ id: orders.id })

      await db.insert(orderItems).values({
        tenantId: tenant.id,
        orderId: order.id,
        productId: product.id,
        productName: product.name,
        productSku: product.sku,
        quantity: qty,
        unitPrice: product.price,
        totalPrice: lineTotal,
      })

      if (i % 4 === 0) {
        await db.insert(orderItems).values({
          tenantId: tenant.id,
          orderId: order.id,
          productId: second.id,
          productName: second.name,
          productSku: second.sku,
          quantity: 1,
          unitPrice: second.price,
          totalPrice: second.price,
        })
      }

      createdOrders++
    }

    const lowStock = CATALOG.filter((item) => item.quantity <= 10).length
    console.log(`Products ready: ${productRows.length} (${lowStock} low-stock SKUs)`)
    console.log(`Customers ready: ${customerRows.length}`)
    console.log(`Orders created: ${createdOrders}, already present: ${skippedOrders}`)
    console.log("Seed complete. Other tenants were not modified.")
  } finally {
    await client.end({ timeout: 5 })
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
