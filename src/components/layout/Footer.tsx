import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-content border-t border-border px-6 py-10 sm:px-10 lg:px-12">
      <div className="flex flex-col gap-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.fullName}
        </p>
        <a href={`mailto:${site.email}`} className="hover:text-ink">
          {site.email}
        </a>
      </div>
    </footer>
  );
}
