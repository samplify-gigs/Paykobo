import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/lib/data";

// Large screens only: the vertical category list from the tablet/desktop reference.
export default function CategorySidebar() {
  return (
    <aside aria-label="Categories" className="hidden w-60 shrink-0 rounded-xl bg-card lg:block">
      <ul className="py-2">
        {categories.map((category) => (
          <li key={category.name}>
            <Link href={category.href} className="flex items-center justify-between px-5 py-2.5 text-sm hover:text-primary">
              {category.name}
              <ChevronRight size={16} className="text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
