import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTES } from "./constants/appRoutes";
import { STORAGE_KEYS } from "./constants/storageKeys";

const AUTH_PAGES = Object.values(ROUTES.AUTH);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get(STORAGE_KEYS.ACCESS_TOKEN);

  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (isAuthPage && token) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL(ROUTES.AUTH.LOGIN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/signup",
    "/forgot-password",
    "/forgot-password-success",
    "/set-new-password",
    "/verification",
    "/dashboard/:path*",
    "/user/:path*",
    "/account/:path*",
  ],
};
