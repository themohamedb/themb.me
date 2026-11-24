"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navItems } from "@/lib/nav";
import { site } from "@/lib/site";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

export function FloatingMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      {open && (
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed bottom-24 right-6 z-50 w-[min(280px,calc(100vw-3rem))] rounded-2xl border border-border bg-surface p-5 shadow-2xl"
        >
          <nav className="flex flex-col">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-3 text-sm font-semibold text-white ${
                  index !== navItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                {item.label}
                <ArrowIcon className="text-muted" />
              </Link>
            ))}
          </nav>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block text-center text-[11px] text-muted hover:text-ink"
          >
            {site.email}
          </a>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-8 right-6 z-50 flex size-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform active:scale-95"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
