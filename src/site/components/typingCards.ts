/**
 * The result card for the typing test: 1080×1350 (4:5, made for Instagram and X).
 *
 * One focal point (the wpm), one signature element (the speed curve, with its peak and
 * average), and one personal detail (the passage you typed, mistakes underlined).
 * Ink on paper, like a well-set chart in a newspaper: no gradients, no texture, one colour
 * (red) and only where it means something: a mistake.
 */

/** One finished run. */
export type RunCard = {
  wpm: number;
  acc: number;
  secs: number;
  chars: number;
  series: number[];
  passage: string;
  typed: string;
};

const W = 1080;
const H = 1350;
const M = 96; // outer margin
const PAPER = "#ffffff";
const INK = "#1b1a17";
const SOFT = "#6f6b63";
const FAINT = "rgba(27,26,23,0.10)";
const LINE_INK = "#1b1a17";
const RED = "#cf4a3b";

function fonts() {
  const css = getComputedStyle(document.documentElement);
  const get = (v: string, fallback: string) => css.getPropertyValue(v).trim() || fallback;
  return {
    serif: get("--font-serif", "Georgia, serif"),
    mono: get("--font-mono", "ui-monospace, monospace"),
    sans: get("--font-sans", "system-ui, sans-serif"),
  };
}
type Fonts = ReturnType<typeof fonts>;

const longDate = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** A smooth curve through points (midpoint quadratic smoothing). */
function smoothPath(ctx: CanvasRenderingContext2D, pts: (readonly [number, number])[]) {
  const [first] = pts;
  if (!first) return;
  ctx.moveTo(first[0], first[1]);
  if (pts.length === 1) return;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i]!;
    const [nx, ny] = pts[i + 1]!;
    ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
  }
  const last = pts[pts.length - 1]!;
  ctx.lineTo(last[0], last[1]);
}

function paper(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
}

function header(ctx: CanvasRenderingContext2D, f: Fonts) {
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = INK;
  ctx.font = `500 34px ${f.sans}`;
  ctx.fillText("Typing test", M, 150);
  ctx.fillStyle = SOFT;
  ctx.font = `400 30px ${f.sans}`;
  ctx.textAlign = "right";
  ctx.fillText(longDate(), W - M, 150);
  ctx.textAlign = "left";
}

function score(ctx: CanvasRenderingContext2D, f: Fonts, run: RunCard) {
  ctx.fillStyle = INK;
  ctx.font = `500 300px ${f.sans}`;
  ctx.letterSpacing = "-14px";
  const text = String(run.wpm);
  ctx.fillText(text, M - 14, 500);
  const w = ctx.measureText(text).width;
  ctx.letterSpacing = "0px";
  ctx.fillStyle = SOFT;
  ctx.font = `400 40px ${f.sans}`;
  ctx.fillText("wpm", M - 14 + w + 26, 500);
  // one calm line of supporting facts, in plain text
  ctx.font = `400 34px ${f.sans}`;
  ctx.fillText(`${run.acc}% accuracy, ${run.secs} seconds, ${run.chars} characters`, M, 575);
}

function curve(ctx: CanvasRenderingContext2D, f: Fonts, run: RunCard) {
  const x0 = M;
  const y0 = 660;
  const w = W - M * 2;
  const h = 250;
  const s = run.series.length ? run.series : [run.wpm];
  const peak = Math.max(...s);
  const avg = run.wpm;
  const max = Math.max(peak, 20) * 1.18;
  const pts = s.map((v, i) => [x0 + (s.length === 1 ? w : (i / (s.length - 1)) * w), y0 + h - (v / max) * h] as const);

  // baseline
  ctx.strokeStyle = FAINT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + h);
  ctx.lineTo(x0 + w, y0 + h);
  ctx.stroke();

  // fill under the curve
  ctx.beginPath();
  smoothPath(ctx, pts);
  ctx.lineTo(pts[pts.length - 1]![0], y0 + h);
  ctx.lineTo(pts[0]![0], y0 + h);
  ctx.closePath();
  ctx.fillStyle = "rgba(27,26,23,0.03)";
  ctx.fill();

  // average, dashed
  const ay = y0 + h - (avg / max) * h;
  ctx.setLineDash([6, 12]);
  ctx.strokeStyle = "rgba(27,26,23,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, ay);
  ctx.lineTo(x0 + w, ay);
  ctx.stroke();
  ctx.setLineDash([]);

  // the curve
  ctx.beginPath();
  smoothPath(ctx, pts);
  ctx.strokeStyle = LINE_INK;
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  // peak marker, labelled
  const pi = s.indexOf(peak);
  const [px, py] = pts[pi]!;
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  ctx.arc(px, py, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = LINE_INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = `28px ${f.mono}`;
  const label = `peak ${peak}`;
  const lw = ctx.measureText(label).width;
  const lx = Math.min(Math.max(px - lw / 2, x0), x0 + w - lw);
  ctx.fillText(label, lx, Math.max(py - 28, y0 - 6));

  // axis: just start and end
  ctx.fillStyle = SOFT;
  ctx.font = `26px ${f.mono}`;
  ctx.fillText("0s", x0, y0 + h + 42);
  ctx.textAlign = "right";
  ctx.fillText(`${run.secs}s`, x0 + w, y0 + h + 42);
  ctx.textAlign = "left";

  // average label on a paper backing, so the curve never runs through it
  const avgLabel = `avg ${avg}`;
  const aw = ctx.measureText(avgLabel).width;
  const ax = x0;
  const aly = ay - 14;
  ctx.fillStyle = PAPER;
  ctx.fillRect(ax - 8, aly - 26, aw + 16, 36);
  ctx.fillStyle = SOFT;
  ctx.fillText(avgLabel, ax, aly);
}

/** The passage, like a receipt: typed text in ink, mistakes underlined in red. Max three lines. */
function passage(ctx: CanvasRenderingContext2D, f: Fonts, run: RunCard) {
  const x0 = M;
  const top = 1030;
  const width = W - M * 2;
  const lineH = 44;
  ctx.font = `28px ${f.mono}`;
  const cw = ctx.measureText("m").width;
  const perLine = Math.floor(width / cw);

  // wrap on spaces
  const words = run.passage.split(" ");
  const lines: { start: number; text: string }[] = [];
  let line = "";
  let start = 0;
  let pos = 0;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > perLine && line) {
      lines.push({ start, text: line });
      start = pos;
      line = word;
    } else line = next;
    pos += word.length + 1;
  }
  if (line) lines.push({ start, text: line });

  const shown = lines.slice(0, 3);
  shown.forEach((l, li) => {
    const y = top + li * lineH;
    let text = l.text;
    if (li === 2 && lines.length > 3) text = `${text.slice(0, Math.max(0, perLine - 1))}…`;
    for (let i = 0; i < text.length; i++) {
      const gi = l.start + i;
      const ok = run.typed[gi] === run.passage[gi];
      ctx.fillStyle = ok ? "rgba(27,26,23,0.55)" : RED;
      ctx.fillText(text[i]!, x0 + i * cw, y);
      if (!ok && text[i] !== "…") {
        ctx.fillRect(x0 + i * cw, y + 8, cw, 3);
      }
    }
  });
}

function footer(ctx: CanvasRenderingContext2D, f: Fonts) {
  ctx.strokeStyle = FAINT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(M, H - 176);
  ctx.lineTo(W - M, H - 176);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = `400 32px ${f.sans}`;
  ctx.fillText("themb.me/type", M, H - 108);
}

export async function renderCard(run: RunCard): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  await document.fonts.ready;
  const f = fonts();
  paper(ctx);
  header(ctx, f);
  score(ctx, f, run);
  curve(ctx, f, run);
  passage(ctx, f, run);
  footer(ctx, f);
  return canvas.toDataURL("image/png");
}
