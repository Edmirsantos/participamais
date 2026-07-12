import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (process.env.AUTH_ENFORCEMENT !== "enabled") return NextResponse.next();
  const session = request.cookies.get("__session")?.value;
  if (!session) {
    const loginUrl = new URL("/entrar", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
