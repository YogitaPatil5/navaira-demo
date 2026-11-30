import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Temporary site-wide maintenance mode.
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Keep the maintenance page and Next.js assets available so it can render.
  if (
    pathname === "/maintenance" ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/maintenance", request.url));
}

export const config = {
  matcher: ["/:path*"],
};
