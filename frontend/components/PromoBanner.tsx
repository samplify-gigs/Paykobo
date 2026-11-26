import Image from "next/image";
import Link from "next/link";

// Wide desktop only: side banner next to the carousel, like the green tile in the reference.
export default function PromoBanner() {
  return (
    <Link href="/shop/new" className="relative hidden w-56 shrink-0 overflow-hidden rounded-xl bg-primary xl:block">
      <Image src="/images/promo.jpg" alt="" fill sizes="224px" className="object-cover" />
      <div className="relative p-5 text-accent">
        <p className="text-2xl font-bold leading-tight">Best new season picks</p>
        <span className="mt-3 inline-block rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-secondary">Discover</span>
      </div>
    </Link>
  );
}
