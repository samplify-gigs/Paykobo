import Link from "next/link";
import { categories } from "@/lib/data";
import CategoryIcon from "./CategoryIcon";

// Mobile/tablet icon grid. On large screens the sidebar replaces it.
export default function CategoryGrid() {
  return (
    <section className="lg:hidden">
      <h2 className="mb-3 text-lg font-bold">Categories</h2>
      <ul className="grid grid-cols-4 gap-y-4 rounded-xl border border-border bg-card p-4 md:grid-cols-8">
        {categories.map((category) => (
          <li key={category.name}>
            <Link href={category.href} className="flex flex-col items-center gap-2 text-xs hover:text-primary">
              <CategoryIcon name={category.icon} />
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
