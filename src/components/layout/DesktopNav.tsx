import Link from "next/link";
import { navItems } from "@/lib/nav";
import { site } from "@/lib/site";

export function DesktopNav() {
  return (
    <header className="hidden border-b border-border md:block">
      <div className="mx-auto flex max-w-content items-center justify-between px-10 py-5 lg:px-12">
        <Link href="/" className="text-sm font-semibold text-white">
          {site.name}
        </Link>
        <nav className="flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
