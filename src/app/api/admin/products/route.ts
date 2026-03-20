import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts, type ProductInput } from "@/lib/catalog";
import { isAuthenticatedRequest } from "@/lib/auth";

function parseCsv(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((v) => String(v).trim())
      .filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/[,\n]/)
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

export async function GET(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }
  return NextResponse.json({ items: getAllProducts() });
}

export async function POST(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as ProductInput & {
      tags?: string[] | string;
      platforms?: string[] | string;
    };
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();

    if (!name || !description) {
      return NextResponse.json(
        { error: "产品名称和简介不能为空" },
        { status: 400 }
      );
    }

    const created = createProduct({
      ...body,
      name,
      description,
      tags: parseCsv(body.tags),
      platforms: parseCsv(body.platforms),
    });
    return NextResponse.json({ success: true, item: created });
  } catch {
    return NextResponse.json({ error: "请求无效" }, { status: 400 });
  }
}
