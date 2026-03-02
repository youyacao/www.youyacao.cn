import { NextRequest, NextResponse } from "next/server";
import { getFooterData, saveFooterData, type FooterData } from "@/lib/footer";
import { isAuthenticatedRequest } from "@/lib/auth";

export async function GET() {
  try {
    const data = getFooterData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to read footer:", error);
    return NextResponse.json(
      { error: "Failed to read footer data" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = body as FooterData;

    // Basic validation
    if (
      !data.aboutUs ||
      !data.products ||
      !data.contact ||
      !data.copyright ||
      !data.legalLinks
    ) {
      return NextResponse.json(
        { error: "Invalid footer data structure" },
        { status: 400 }
      );
    }

    saveFooterData(data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save footer:", error);
    return NextResponse.json(
      { error: "Failed to save footer data" },
      { status: 500 }
    );
  }
}
