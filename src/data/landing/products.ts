export type LandingProduct = {
  id: string;
  name: string;
  price: string;
  image: string;
  rating: string;
  stock: string;
  badge?: string;
};

export const kathmanduProducts: LandingProduct[] = [
  {
    id: "pashmina",
    name: "Pashmina wrap",
    price: "Rs. 4,800",
    image: "/landing/product-pashmina.jpg",
    rating: "4.9",
    stock: "18 in stock",
    badge: "Bestseller",
  },
  {
    id: "lokta",
    name: "Lokta journal",
    price: "Rs. 1,250",
    image: "/landing/product-lokta.jpg",
    rating: "4.8",
    stock: "3 left",
    badge: "Low stock",
  },
  {
    id: "brass",
    name: "Brass diya",
    price: "Rs. 2,100",
    image: "/landing/product-brass.jpg",
    rating: "5.0",
    stock: "11 in stock",
  },
  {
    id: "bowl",
    name: "Singing bowl",
    price: "Rs. 3,600",
    image: "/landing/product-singing-bowl.jpg",
    rating: "4.9",
    stock: "7 in stock",
  },
];

export const pokharaProducts: LandingProduct[] = [
  {
    id: "kurta",
    name: "Cotton kurta",
    price: "Rs. 2,400",
    image: "/landing/product-cotton-kurta.jpg",
    rating: "4.7",
    stock: "14 in stock",
  },
  {
    id: "scarf",
    name: "Dhaka scarf",
    price: "Rs. 1,150",
    image: "/landing/product-dhaka-scarf.jpg",
    rating: "4.9",
    stock: "9 in stock",
    badge: "New",
  },
  {
    id: "shawl",
    name: "Wool shawl",
    price: "Rs. 3,200",
    image: "/landing/product-wool-shawl.jpg",
    rating: "4.8",
    stock: "6 in stock",
  },
  {
    id: "tote",
    name: "Dhaka tote",
    price: "Rs. 1,650",
    image: "/landing/product-dhaka-tote.jpg",
    rating: "4.6",
    stock: "12 in stock",
  },
];

export const lalitpurProducts: LandingProduct[] = [
  {
    id: "tea",
    name: "Ilam tea",
    price: "Rs. 650",
    image: "/landing/product-ilam-tea.jpg",
    rating: "4.9",
    stock: "32 in stock",
    badge: "Bestseller",
  },
  {
    id: "timur",
    name: "Timur pack",
    price: "Rs. 280",
    image: "/landing/product-timur.jpg",
    rating: "4.7",
    stock: "21 in stock",
  },
  {
    id: "hamper",
    name: "Gift hamper",
    price: "Rs. 2,900",
    image: "/landing/product-gift-hamper.jpg",
    rating: "5.0",
    stock: "8 in stock",
  },
  {
    id: "tea-tin",
    name: "Ilam tea tin",
    price: "Rs. 890",
    image: "/landing/product-ilam-tea.jpg",
    rating: "4.8",
    stock: "16 in stock",
  },
];
