import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { formatPrice, type Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-square bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 50vw"
          className="object-cover"
        />
        {product.isNew && (
          <span className="absolute left-2 top-2 rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-secondary">New</span>
        )}
        <button aria-label={`Add ${product.name} to wishlist`} className="absolute right-2 top-2 rounded-full bg-background p-1.5 hover:text-primary">
          <Heart size={16} />
        </button>
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="mt-1 font-bold">{formatPrice(product.price)}</p>
        {product.oldPrice && (
          <p className="mt-0.5 text-xs text-muted-foreground">
            <span className="mr-2 rounded bg-primary px-1.5 py-0.5 font-semibold text-accent">-{discount}%</span>
            <s>{formatPrice(product.oldPrice)}</s>
          </p>
        )}
      </div>
    </article>
  );
}
