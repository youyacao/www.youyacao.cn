import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/** 浏览器默认请求 /favicon.ico；站点图标使用 app/icon.svg，在此对齐避免访问日志里大量 404 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/favicon.ico") {
    return NextResponse.rewrite(new URL("/icon.svg", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/favicon.ico",
};
