export type Category = { name: string; href: string; icon: string };
export type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  isNew?: boolean;
};
export type Slide = {
  title: string;
  image: string;
};

export const STORE_NAME = "Paykobo";

// Images live in /public/images — replace with your own files.
export const slides: Slide[] = [
  {
    title: "Discover the perfect shopping journey",
    image: "/images/hero-1.jpg",
  },
  {
    title: "Pay 30 days later",
    image: "/images/hero-2.jpg",
  },
];

// `icon` must match a key in components/CategoryIcon.tsx
export const categories: Category[] = [
  { name: "Computer", href: "/category/computer", icon: "computer" },
  {
    name: "Scanners & Printers",
    href: "/category/scanners-printers",
    icon: "scanners_printers",
  },
  {
    name: "Conferencing",
    href: "/category/conferencing",
    icon: "conferencing",
  },
  { name: "Networking", href: "/category/networking", icon: "networking" },
  {
    name: "Servers & Workstations",
    href: "/category/servers-workstations",
    icon: "servers_workstations",
  },
  {
    name: "POS & Digital Signage",
    href: "/category/pos-digital-signage",
    icon: "pos_signage",
  },
  { name: "Software", href: "/category/software", icon: "software" },
  {
    name: "Power Management",
    href: "/category/power-management",
    icon: "power_management",
  },
  { name: "Electronics", href: "/category/electronics", icon: "electronics" },
  {
    name: "Office Solutions",
    href: "/category/office-solutions",
    icon: "office_solutions",
  },
  {
    name: "Data Storage",
    href: "/category/data-storage",
    icon: "data_storage",
  },
  { name: "Radio", href: "/category/radio", icon: "radio" },
  { name: "Brands", href: "/category/brands", icon: "brands" },
  
];

export const products: Product[] = [
  {
    id: 1,
    name: "Leather Shoulder Bag",
    price: 85000,
    image: "/images/bag-1.jpg",
    isNew: true,
  },
  {
    id: 2,
    name: "Moonbeam Pink Sneakers",
    price: 137500,
    oldPrice: 250000,
    image: "/images/shoe-1.jpg",
    isNew: true,
  },
  {
    id: 3,
    name: "Ace Court Sneakers",
    price: 98000,
    image: "/images/shoe-2.jpg",
  },
  {
    id: 4,
    name: "Classic Steel Watch",
    price: 120000,
    image: "/images/watch-1.jpg",
  },
  { id: 5, name: "Canvas Tote", price: 32000, image: "/images/bag-2.jpg" },
  {
    id: 6,
    name: "Aviator Sunglasses",
    price: 28000,
    oldPrice: 40000,
    image: "/images/glasses-1.jpg",
  },
  {
    id: 7,
    name: "Linen Shirt",
    price: 24000,
    image: "/images/shirt-1.jpg",
    isNew: true,
  },
  {
    id: 8,
    name: "Daily Face Serum",
    price: 18500,
    image: "/images/beauty-1.jpg",
  },
];

export const perks = [
  { title: "Nationwide delivery", text: "To any location of your choice" },
  { title: "Credit facility", text: "Where you can pay 30 days later" },
  {
    title: "Price promise",
    text: "Tell us and we will beat the competitor's price",
  },
];

export const formatPrice = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;
