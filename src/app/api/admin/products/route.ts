import { NextRequest, NextResponse } from "next/server";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getCategoryParentOptions,
  PLATFORM_OPTIONS,
  updateProduct,
  type ProductInput,
} from "@/lib/catalog";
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
  return NextResponse.json({
    items: getAllProducts(),
    categoryParentOptions: getCategoryParentOptions(),
    platformOptions: [...PLATFORM_OPTIONS],
  });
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

export async function PUT(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as ProductInput & {
      targetId?: string;
      tags?: string[] | string;
      platforms?: string[] | string;
    };
    const targetId = String(body.targetId ?? "").trim();
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    if (!targetId || !name || !description) {
      return NextResponse.json(
        { error: "targetId、产品名称和简介不能为空" },
        { status: 400 }
      );
    }
    const updated = updateProduct(targetId, {
      ...body,
      name,
      description,
      tags: parseCsv(body.tags),
      platforms: parseCsv(body.platforms),
    });
    if (!updated) {
      return NextResponse.json({ error: "产品不存在" }, { status: 404 });
    }
    return NextResponse.json({ success: true, item: updated });
  } catch {
    return NextResponse.json({ error: "请求无效" }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "未登录或登录已过期" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = String(searchParams.get("id") ?? "").trim();
    if (!id) return NextResponse.json({ error: "缺少 id" }, { status: 400 });
    const ok = deleteProduct(id);
    if (!ok) return NextResponse.json({ error: "产品不存在" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "请求无效" }, { status: 400 });
  }
}
