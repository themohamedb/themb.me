/**
 * The "coming soon" gate. Visitors see /soon until they enter the preview code.
 *
 * The cookie holds a hash of the code plus a revocation version, never the code itself.
 * To lock everyone out again: change PREVIEW_PASSWORD, or bump PREVIEW_VERSION.
 * Open tabs notice within a minute (see PreviewWatch) and fall back to /soon.
 *
 * Env: PREVIEW_PASSWORD (the code), PREVIEW_VERSION (revocation), PREVIEW_GATE=off (open the site).
 */

export const PREVIEW_COOKIE = "themb_preview";
export const PREVIEW_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function previewPassword() {
  return process.env.PREVIEW_PASSWORD || "";
}

function previewVersion() {
  return process.env.PREVIEW_VERSION || "2";
}

export function gateIsOn() {
  return process.env.PREVIEW_GATE !== "off";
}

export async function previewToken(password: string) {
  const data = new TextEncoder().encode(`themb.me/preview:v${previewVersion()}:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** True when this cookie still unlocks the site. With no code set, nothing does. */
export async function hasAccess(cookie: string | undefined) {
  if (!gateIsOn()) return true;
  return Boolean(cookie) && previewPassword() !== "" && cookie === (await previewToken(previewPassword()));
}
