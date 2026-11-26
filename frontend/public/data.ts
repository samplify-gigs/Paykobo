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
  text: string;
  cta: string;
  href: string;
  image: string;
};

export const STORE_NAME = "Shopease";

// Images live in /public/images — replace with your own files.
export const slides: Slide[] = [
  {
    title: "Discover the perfect shopping journey",
    text: "New arrivals in fashion, shoes and accessories.",
    cta: "Shop now",
    href: "/shop",
    image: "/images/hero-1.jpg",
  },
  {
    title: "Pay 30 days later",
    text: "Flexible credit on orders across the store.",
    cta: "Learn more",
    href: "/credit",
    image: "/images/hero-2.jpg",
  },
  {
    title: "Up to 40% off footwear",
    text: "Sneakers, loafers and sandals while stocks last.",
    cta: "View deals",
    href: "/shop/shoes",
    image: "/images/hero-3.jpg",
  },
];

// `icon` must match a key in components/CategoryIcon.tsx
export const categories: Category[] = [
  { name: "Watches", href: "/shop/watches", icon: "watch" },
  { name: "Bags", href: "/shop/bags", icon: "bag" },
  { name: "Beauty", href: "/shop/beauty", icon: "sparkles" },
  { name: "Clothing", href: "/shop/clothing", icon: "shirt" },
  { name: "Accessories", href: "/shop/accessories", icon: "glasses" },
  { name: "Shoes", href: "/shop/shoes", icon: "footprints" },
  { name: "Lifestyle", href: "/shop/lifestyle", icon: "heart" },
  { name: "More", href: "/shop", icon: "more" },
];

export const products: Product[] = [
  { id: 1, name: "Leather Shoulder Bag", price: 85000, image: "/images/bag-1.jpg", isNew: true },
  { id: 2, name: "Moonbeam Pink Sneakers", price: 137500, oldPrice: 250000, image: "/images/shoe-1.jpg", isNew: true },
  { id: 3, name: "Ace Court Sneakers", price: 98000, image: "/images/shoe-2.jpg" },
  { id: 4, name: "Classic Steel Watch", price: 120000, image: "/images/watch-1.jpg" },
  { id: 5, name: "Canvas Tote", price: 32000, image: "/images/bag-2.jpg" },
  { id: 6, name: "Aviator Sunglasses", price: 28000, oldPrice: 40000, image: "/images/glasses-1.jpg" },
  { id: 7, name: "Linen Shirt", price: 24000, image: "/images/shirt-1.jpg", isNew: true },
  { id: 8, name: "Daily Face Serum", price: 18500, image: "/images/beauty-1.jpg" },
];

export const perks = [
  { title: "Nationwide delivery", text: "To any location of your choice" },
  { title: "Credit facility", text: "Where you can pay 30 days later" },
  { title: "Price promise", text: "Tell us and we will beat the competitor's price" },
];

export const formatPrice = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;
