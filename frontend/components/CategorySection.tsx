"use client";

import { useState } from "react";
import { categories } from "@/lib/data";
import CategoriesModal from "./CategoriesModal";
import CategoryCard from "./CategoryCard";

// Tints that sit well next to the lime brand color. Primary is kept for accents only,
// and greens are avoided so the cards never compete with it.
const gradients = [
  "from-sky-200 to-sky-50 dark:from-sky-900/60 dark:to-sky-950/30",
  "from-amber-200 to-amber-50 dark:from-amber-900/50 dark:to-amber-950/30",
  "from-violet-200 to-violet-50 dark:from-violet-900/60 dark:to-violet-950/30",
  "from-rose-200 to-rose-50 dark:from-rose-900/50 dark:to-rose-950/30",
  "from-orange-200 to-orange-50 dark:from-orange-900/50 dark:to-orange-950/30",
  "from-indigo-200 to-indigo-50 dark:from-indigo-900/60 dark:to-indigo-950/30",
];

// First six categories are featured; the rest live in the View All modal.
const featuredCategories = categories.slice(0, 6);

export default function CategorySection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section aria-labelledby="shop-by-category">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="shop-by-category" className="text-lg font-bold md:text-xl">
          Shop by Category
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-sm font-semibold underline decoration-primary decoration-2 underline-offset-4 hover:opacity-80"
        >
          View All
        </button>
      </div>

      {/* 3 per row on mobile and tablet (two tidy rows of six), 6 across on lg */}
      <ul className="grid grid-cols-3 gap-3 md:gap-4 lg:grid-cols-6">
        {featuredCategories.map((category, index) => (
          <li key={category.href}>
            <CategoryCard category={category} gradient={gradients[index]} />
          </li>
        ))}
      </ul>

      <CategoriesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
