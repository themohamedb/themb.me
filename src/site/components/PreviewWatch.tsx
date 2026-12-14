"use client";

import { useEffect } from "react";

const LAST_RELOAD = "preview-watch:last-reload";
const MIN_GAP = 5 * 60 * 1000; // never reload a tab more than once in 5 minutes

/**
 * If preview access is revoked (new code, or a version bump), open tabs of the full site
 * find out within a minute, or when the tab is looked at again, and reload once to the
 * coming-soon page.
 *
 * It never runs on the coming-soon page itself (which is served at the normal URL),
 * and it never reloads twice in a row, so it can't loop.
 */
export function PreviewWatch() {
  useEffect(() => {
    const onComingSoon = () => Boolean(document.querySelector(".soon, .moka")) || window.location.pathname === "/soon";
    if (onComingSoon()) return;

    let stopped = false;
    const check = async () => {
      if (stopped || document.visibilityState !== "visible" || onComingSoon()) return;
      try {
        const res = await fetch("/api/preview", { cache: "no-store" });
        if (!res.ok) return;
        const { ok } = (await res.json()) as { ok: boolean };
        if (ok || stopped) return;
        let last = 0;
        try {
          last = Number(sessionStorage.getItem(LAST_RELOAD) ?? 0);
          if (Date.now() - last < MIN_GAP) return;
          sessionStorage.setItem(LAST_RELOAD, String(Date.now()));
        } catch {
          /* no storage: still safe, the coming-soon check above stops repeats */
        }
        window.location.reload();
      } catch {
        /* offline: try again later */
      }
    };

    const id = window.setInterval(check, 60_000);
    const onShow = () => void check();
    document.addEventListener("visibilitychange", onShow);
    window.addEventListener("focus", onShow);
    return () => {
      stopped = true;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onShow);
      window.removeEventListener("focus", onShow);
    };
  }, []);
  return null;
}
