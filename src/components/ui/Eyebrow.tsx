export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
      {children}
    </p>
  );
}
