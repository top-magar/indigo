import { STORE_TIMEZONE } from "./metrics"

export const DASHBOARD_RANGES = ["today", "7d", "30d", "90d", "month", "custom"] as const
export type DashboardRange = (typeof DASHBOARD_RANGES)[number]

export interface PeriodBounds {
  from: Date
  to: Date
  previousFrom: Date
  previousTo: Date
  range: DashboardRange
}

function tzOffsetMs(date: Date, timeZone: string): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  )
  const hour = Number(parts.hour) === 24 ? 0 : Number(parts.hour)
  const asUTC = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    hour,
    Number(parts.minute),
    Number(parts.second),
  )
  return asUTC - date.getTime()
}

export function zonedYmd(date: Date, timeZone: string = STORE_TIMEZONE): { year: number; month: number; day: number } {
  const ymd = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
  const [year, month, day] = ymd.split("-").map(Number)
  return { year, month, day }
}

export function startOfZonedDay(date: Date, timeZone: string = STORE_TIMEZONE): Date {
  const { year, month, day } = zonedYmd(date, timeZone)
  const utcMidnight = Date.UTC(year, month - 1, day, 0, 0, 0)
  return new Date(utcMidnight - tzOffsetMs(new Date(utcMidnight), timeZone))
}

export function endOfZonedDay(date: Date, timeZone: string = STORE_TIMEZONE): Date {
  const start = startOfZonedDay(date, timeZone)
  const next = new Date(start.getTime() + 36 * 60 * 60 * 1000)
  return new Date(startOfZonedDay(next, timeZone).getTime() - 1)
}

export function addZonedDays(date: Date, days: number, timeZone: string = STORE_TIMEZONE): Date {
  const start = startOfZonedDay(date, timeZone)
  return startOfZonedDay(new Date(start.getTime() + days * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000), timeZone)
}

export function parseDashboardRange(value: string | undefined | null): DashboardRange {
  if (value && (DASHBOARD_RANGES as readonly string[]).includes(value)) {
    return value as DashboardRange
  }
  return "30d"
}

export function isDashboardRange(value: string | undefined | null): value is DashboardRange {
  return !!value && (DASHBOARD_RANGES as readonly string[]).includes(value)
}

const YMD_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

export function isYmd(value: string | undefined | null): value is string {
  if (!value || !YMD_PATTERN.test(value)) return false
  const [, year, month, day] = value.match(YMD_PATTERN) ?? []
  const utc = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
  return utc.getUTCFullYear() === Number(year)
    && utc.getUTCMonth() === Number(month) - 1
    && utc.getUTCDate() === Number(day)
}

/** Format a picker Date with its local calendar day, never UTC via toISOString. */
export function formatLocalYmd(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/** Parse YYYY-MM-DD as a local calendar date for date pickers. */
export function parseLocalYmd(value: string): Date | undefined {
  if (!isYmd(value)) return undefined
  const [, year, month, day] = value.match(YMD_PATTERN) ?? []
  return new Date(Number(year), Number(month) - 1, Number(day))
}

function zonedDayFromYmd(value: string, timeZone: string): Date | null {
  if (!isYmd(value)) return null
  const [, year, month, day] = value.match(YMD_PATTERN) ?? []
  // Noon UTC stays on the same Kathmandu calendar day (UTC+5:45).
  return startOfZonedDay(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), 12)), timeZone)
}

export function getPeriodBounds(
  range: DashboardRange,
  customFrom?: string,
  customTo?: string,
  now: Date = new Date(),
  timeZone: string = STORE_TIMEZONE,
): PeriodBounds {
  const todayStart = startOfZonedDay(now, timeZone)
  const todayEnd = endOfZonedDay(now, timeZone)
  let from = todayStart
  let to = todayEnd

  switch (range) {
    case "today":
      from = todayStart
      to = todayEnd
      break
    case "7d":
      from = addZonedDays(todayStart, -6, timeZone)
      to = todayEnd
      break
    case "90d":
      from = addZonedDays(todayStart, -89, timeZone)
      to = todayEnd
      break
    case "month": {
      const { year, month } = zonedYmd(now, timeZone)
      from = startOfZonedDay(new Date(Date.UTC(year, month - 1, 1, 12)), timeZone)
      to = todayEnd
      break
    }
    case "custom": {
      const fromDay = customFrom ? zonedDayFromYmd(customFrom, timeZone) : null
      const toDay = customTo ? zonedDayFromYmd(customTo, timeZone) : null
      from = fromDay ?? addZonedDays(todayStart, -29, timeZone)
      to = toDay ? endOfZonedDay(toDay, timeZone) : todayEnd
      if (from > to) {
        const swap = from
        from = startOfZonedDay(to, timeZone)
        to = endOfZonedDay(swap, timeZone)
      }
      break
    }
    case "30d":
    default:
      from = addZonedDays(todayStart, -29, timeZone)
      to = todayEnd
      break
  }

  const duration = to.getTime() - from.getTime()
  const previousTo = new Date(from.getTime() - 1)
  const previousFrom = new Date(previousTo.getTime() - duration)

  return { from, to, previousFrom, previousTo, range }
}

export function eachZonedDay(from: Date, to: Date, timeZone: string = STORE_TIMEZONE): string[] {
  const days: string[] = []
  let cursor = startOfZonedDay(from, timeZone)
  const last = startOfZonedDay(to, timeZone)
  while (cursor.getTime() <= last.getTime()) {
    const { year, month, day } = zonedYmd(cursor, timeZone)
    days.push(`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`)
    cursor = addZonedDays(cursor, 1, timeZone)
  }
  return days
}

export function formatChartLabel(ymd: string): string {
  const [, month, day] = ymd.split("-")
  return `${day}/${month}`
}

export function rangeChangeLabel(range: DashboardRange): string {
  switch (range) {
    case "today":
      return "vs yesterday"
    case "7d":
      return "vs previous 7 days"
    case "90d":
      return "vs previous 90 days"
    case "month":
      return "vs previous period"
    case "custom":
      return "vs previous period"
    case "30d":
    default:
      return "vs previous 30 days"
  }
}
