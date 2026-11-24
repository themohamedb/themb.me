export function Pill({ children }: { children: string }) {
  return (
    <span className="inline-flex h-[21px] shrink-0 items-center justify-center whitespace-nowrap rounded-pill border border-border bg-surface-alt px-3 text-[9px] text-muted sm:text-[10px]">
      {children}
    </span>
  );
}
