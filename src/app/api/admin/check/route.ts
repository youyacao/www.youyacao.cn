import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedRequest } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const ok = isAuthenticatedRequest(request);
  return NextResponse.json({ ok });
}
