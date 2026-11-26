import Link from "next/link";
import { Bell, Heart, Home, Receipt, User } from "lucide-react";

const tabs = [
  { label: "Home", href: "/", icon: Home },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Orders", href: "/orders", icon: Receipt },
  { label: "Alerts", href: "/notifications", icon: Bell },
  { label: "Profile", href: "/account", icon: User },
];

// Mobile only, like the reference's tab bar.
export default function BottomNav() {
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden">
      <ul className="grid grid-cols-5">
        {tabs.map(({ label, href, icon: Icon }, index) => (
          <li key={href}>
            <Link
              href={href}
              className={`flex flex-col items-center gap-1 py-2 text-[11px] ${index === 0 ? "text-primary" : "text-muted-foreground"}`}
            >
              <Icon size={22} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
