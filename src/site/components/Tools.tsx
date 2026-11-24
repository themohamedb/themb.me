"use client";

import { useEffect, useRef, useState } from "react";
import { tools, type Tool } from "@/content/site/tools";
import { useLocale } from "../locale";
import { ui } from "../i18n";
import { icons } from "../icons";

/** 0 (black) – 1 (white). Used to keep near-black and very pale brand colours readable. */
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function Logo({ tool }: { tool: Tool }) {
  const icon = tool.icon ? icons[tool.icon] : null;
  if (!icon) return <span className="tile-mark">{tool.mark ?? tool.name[0]}</span>;
  const l = luminance(icon.hex);
  return (
    <svg
      viewBox="0 0 24 24"
      className="tile-logo"
      data-tone={l < 0.15 ? "mono" : l > 0.7 ? "pale" : "brand"}
      style={{ "--brand": icon.hex } as React.CSSProperties}
      aria-hidden
    >
      <path d={icon.path} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

const all = tools.flatMap((g) => g.tools);
const preview = ["Figma", "Cursor", "Claude", "Notion"]
  .map((name) => all.find((x) => x.name === name))
  .filter((x): x is Tool => Boolean(x));

/** A small pill that floats at the bottom. Click it and the tools open above it; click a tool to read how I use it. */
export function ToolsDock() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Tool | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div className="dock-root" ref={root} data-open={open}>
      <div className="dock-panel" role="dialog" aria-label={t(ui.tools)} aria-hidden={!open} inert={!open}>
        <p className="dock-title">{t(ui.toolsNote)}</p>
        {tools.map((group) => (
          <div key={group.id} className="dock-group">
            <p className="dock-label">{t(group.label)}</p>
            <ul className="dock-tiles">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <button
                    type="button"
                    className="tile"
                    data-active={active?.name === tool.name}
                    aria-pressed={active?.name === tool.name}
                    aria-label={tool.name}
                    onMouseEnter={() => setActive(tool)}
                    onFocus={() => setActive(tool)}
                    onClick={() => setActive(tool)}
                  >
                    <Logo tool={tool} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="dock-caption" dir="auto" aria-hidden>
          {active ? (
            <span key={active.name} className="tool-caption-in">
              <span className="tool-name">{active.name}</span> {active.note}
            </span>
          ) : (
            <span className="dock-hint">{t(ui.toolsHint)}</span>
          )}
        </p>
      </div>

      <button type="button" className="dock-pill" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="dock-stack" aria-hidden>
          {preview.map((tool) => (
            <span key={tool.name} className="dock-dot">
              <Logo tool={tool} />
            </span>
          ))}
        </span>
        <span>{t(ui.tools)}</span>
      </button>
    </div>
  );
}
