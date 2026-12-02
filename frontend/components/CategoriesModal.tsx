"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { categoryImage } from "./CategoryCard";

type Props = { isOpen: boolean; onClose: () => void };

export default function CategoriesModal({ isOpen, onClose }: Props) {
  // Lock background scroll and allow Esc to close while the modal is open.
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, onClose]);

  return (
    // The backdrop is always rendered so opacity can animate in and out.
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-all duration-300 ${
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="All categories"
        onClick={(event) => event.stopPropagation()}
        className={`flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl bg-background shadow-2xl transition-all duration-300 ${
          isOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-bold">All categories</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full bg-muted p-2 transition hover:bg-primary hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ul className="grid grid-cols-3 gap-3 overflow-y-auto p-4 sm:grid-cols-4 md:gap-4 md:p-5">
          {categories.map((category) => (
            <li key={category.href}>
              <Link
                href={category.href}
                onClick={onClose}
                className="group flex flex-col items-center gap-2 text-center"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-card p-2 ring-primary transition group-hover:ring-2">
                  <Image
                    src={categoryImage(category)}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 20vw, 30vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-xs font-medium leading-tight md:text-sm">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
