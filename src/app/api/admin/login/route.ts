import { NextRequest, NextResponse } from "next/server";
import {
  checkCredentials,
  getCookieHeader,
  getClearCookieHeader,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const username = String(body.username ?? "").trim();
    const password = String(body.password ?? "");

    if (!checkCredentials(username, password)) {
      return NextResponse.json(
        { success: false, error: "账号或密码错误" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ success: true });
    res.headers.set("Set-Cookie", getCookieHeader());
    return res;
  } catch {
    return NextResponse.json(
      { success: false, error: "请求无效" },
      { status: 400 }
    );
  }
}
