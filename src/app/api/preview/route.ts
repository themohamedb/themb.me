import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PREVIEW_COOKIE, PREVIEW_MAX_AGE, gateIsOn, hasAccess, previewPassword, previewToken } from "@/lib/preview";

/** With the gate off, the unlock endpoint doesn't exist. */
const closed = () => NextResponse.json({ ok: false }, { status: 404 });

/** GET → { ok } whether this browser's access is still valid. Open tabs poll this. */
export async function GET() {
  if (!gateIsOn()) return NextResponse.json({ ok: true }, { headers: { "cache-control": "no-store" } });
  const ok = await hasAccess((await cookies()).get(PREVIEW_COOKIE)?.value);
  return NextResponse.json({ ok }, { headers: { "cache-control": "no-store" } });
}

/** POST { code } → sets the preview cookie if the code is right. */
export async function POST(req: Request) {
  if (!gateIsOn()) return closed();
  const body = (await req.json().catch(() => ({}))) as { code?: unknown };
  const code = typeof body.code === "string" ? body.code : "";
  const ok = code !== "" && code === previewPassword();
  if (!ok) {
    // A short pause makes guessing slower.
    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(PREVIEW_COOKIE, await previewToken(code), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: PREVIEW_MAX_AGE,
  });
  return res;
}

/** DELETE → locks this device again. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(PREVIEW_COOKIE);
  return res;
}
