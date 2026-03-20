import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedRequest } from "@/lib/auth";
import { syncMissingProductsFromJson } from "@/lib/db";

export async function POST(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }

  try {
    syncMissingProductsFromJson();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "同步失败" }, { status: 500 });
  }
}

// 方便后台页面缺失时直接浏览器触发
export async function GET(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }
  try {
    syncMissingProductsFromJson();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "同步失败" }, { status: 500 });
  }
}

