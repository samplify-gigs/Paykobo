import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/lib/data";
import CategoryIcon from "@/components/CategoryIcon"; // adjust to your path

// Large screens only: the vertical category list from the tablet/desktop reference.
export default function CategorySidebar() {
  return (
    <aside aria-label="Categories" className="hidden w-72 shrink-0 rounded-xl bg-card lg:block">
      <ul className="py-2">
        {categories.map((category) => (
          <li key={category.name}>
            <Link
              href={category.href}
              title={category.name}
              className="group flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted/50 hover:text-primary"
            >
              <CategoryIcon
                name={category.icon}
                size={18}
                className="shrink-0 text-muted-foreground group-hover:text-primary"
              />
              <span className="min-w-0 flex-1 truncate">{category.name}</span>
              <ChevronRight size={16} className="shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}