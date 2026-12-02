import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/data";

// One image per category: /public/images/categories/<icon>.png (transparent cut-out works best)
export const categoryImage = (category: Category) =>
  `/images/categories/${category.icon}.png`;

type Props = { category: Category; gradient: string };

export default function CategoryCard({ category, gradient }: Props) {
  return (
    <Link
      href={category.href}
      className={`group relative flex aspect-[4/5] flex-col overflow-hidden rounded-2xl bg-linear-to-br p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${gradient}`}
    >
      <span className="text-sm font-semibold leading-tight text-foreground">
        {category.name}
      </span>
      {/* Brand accent: grows on hover */}
      <span className="mt-2 h-0.5 w-5 rounded-full bg-primary transition-all duration-300 group-hover:w-10" />

      <div className="relative mt-2 flex-1">
        <Image
          src={categoryImage(category)}
          alt=""
          fill
          sizes="(min-width: 875px) 15vw, (min-width: 768px) 30vw, 33vw"
          className="object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </Link>
  );
}
