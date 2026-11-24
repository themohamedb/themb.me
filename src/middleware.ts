import { NextResponse, type NextRequest } from "next/server";
import { PREVIEW_COOKIE, hasAccess } from "@/lib/preview";

/** Everyone sees /soon unless they've unlocked the preview. */
export async function middleware(req: NextRequest) {
  if (await hasAccess(req.cookies.get(PREVIEW_COOKIE)?.value)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/soon";
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, the unlock endpoint, the soon page itself, the office TV screen
  // (public/tv, shown on a TV that can't unlock the preview), and static files (icons).
  matcher: ["/((?!_next/|api/preview|soon|tv(?:/|$)|.*\\.[a-zA-Z0-9]+$).*)"],
};
