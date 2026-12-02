import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";
import { STORE_NAME } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

const menuLinks = [
  { label: "Shop", href: "/shop" },
  { label: "New arrivals", href: "/shop/new" },
  { label: "Deals", href: "/deals" },
  { label: "Brands", href: "/brands" },
  { label: "Help", href: "/help" },
];

function SearchBar() {
  return (
    <form
      role="search"
      className="flex w-full overflow-hidden rounded-xl border border-border bg-card focus-within:border-primary"
    >
      <input
        type="search"
        placeholder="What are you looking for?"
        aria-label="Search the store"
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="bg-primary px-4 text-accent"
      >
        <Search size={18} />
      </button>
    </form>
  );
}

function CartButton() {
  return (
    <Link
      href="/cart"
      aria-label="Cart, 2 items"
      className="relative rounded-full p-2 hover:bg-muted"
    >
      <ShoppingCart size={22} />
      <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-accent">
        2
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      {/* Desktop-only utility bar */}
      <div className="hidden bg-accent py-2 text-center text-sm text-secondary md:block">
        Free delivery on orders over ₦50,000. Call 0201 270 8800
      </div>

      <div className="bg-primary text-center text-sm p-1 lg:hidden ">
        Call 02012708800{" "}
      </div>
      <div className="w-full item-center justify-center p-4 flex">
        <Image
          src="/images/paykobo.png"
          width={170}
          height={90}
          alt="Paykobo logo"
          className="h-auto w-auto"
        />
      </div>

      {/* Mobile: search + cart. Desktop: logo, search, icons. */}
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6">
        <Link href="/" className="hidden text-2xl font-bold md:block">
          {STORE_NAME}
          <span className="text-primary">.</span>
        </Link>
        <div className="flex-1 md:mx-auto md:max-w-2xl">
          <SearchBar />
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/account"
            aria-label="Account"
            className="hidden rounded-full p-2 hover:bg-muted md:block"
          >
            <User size={22} />
          </Link>
          <CartButton />
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-t border-border md:block">
        <ul className="mx-auto flex max-w-7xl gap-8 px-4 py-3 text-sm font-medium">
          {menuLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
