import Link from "next/link";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

type Props = { title: string; href: string; products: Product[] };

export default function ProductSection({ title, href, products }: Props) {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-bold md:text-xl">{title}</h2>
        <Link href={href} className="text-sm font-medium hover:text-primary">See more</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
