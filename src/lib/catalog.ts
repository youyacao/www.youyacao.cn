import "server-only";

import fs from "fs";
import path from "path";

import { getDb } from "@/lib/db";

const PRODUCTS_JSON = path.join(process.cwd(), "src", "data", "products.json");
const CATEGORIES_JSON = path.join(process.cwd(), "src", "data", "categories.json");

export type FooterLink = {
  label: string;
  href: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category?: string;
  categoryName?: string;
  subCategory?: string;
  tags: string[];
  platforms: string[];
  link?: string;
  featured: boolean;
  actionText?: string;
  releaseDate?: string;
  logo?: string;
};

export type CategoryChild = {
  id: string;
  name: string;
};

export type Category = {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  children: CategoryChild[];
};

export type CategoryOption = {
  id: string;
  name: string;
  parentId: string;
  parentName: string;
};

export const PLATFORM_OPTIONS = ["Windows", "macOS", "Android", "Web应用", "IOS应用", "鸿蒙应用"] as const;

export type ProductInput = {
  id?: string;
  name: string;
  description: string;
  category?: string;
  categoryName?: string;
  subCategory?: string;
  tags?: string[];
  platforms?: string[];
  link?: string;
  featured?: boolean;
  actionText?: string;
  releaseDate?: string;
  logo?: string;
};

export type CategoryParentOption = {
  id: string;
  name: string;
};

function parseJson<T>(value: any, fallback: T): T {
  try {
    if (value == null) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  return [];
}

function asCategoryChildren(value: unknown): CategoryChild[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((c) => c && typeof c === "object")
    .map((c) => {
      const o = c as Record<string, unknown>;
      return {
        id: typeof o.id === "string" ? o.id : String(o.id ?? ""),
        name: typeof o.name === "string" ? o.name : String(o.name ?? ""),
      };
    });
}

/** DB 不可用时从静态 JSON 读取（与 seed 数据源一致），避免首页 500 */
function loadProductsFromJsonFallback(): Product[] {
  try {
    const raw = JSON.parse(fs.readFileSync(PRODUCTS_JSON, "utf-8")) as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.map((p: any) => ({
      id: String(p?.id ?? ""),
      name: String(p?.name ?? ""),
      description: String(p?.description ?? ""),
      category: p?.category ?? undefined,
      categoryName: p?.categoryName ?? undefined,
      subCategory: p?.subCategory ?? undefined,
      tags: asStringArray(p?.tags),
      platforms: asStringArray(p?.platforms),
      link: p?.link ?? undefined,
      featured: Boolean(p?.featured),
      actionText: p?.actionText ?? undefined,
      releaseDate: p?.releaseDate ?? undefined,
      logo: p?.logo ?? undefined,
    }));
  } catch {
    return [];
  }
}

function loadCategoriesFromJsonFallback(): Category[] {
  try {
    const raw = JSON.parse(fs.readFileSync(CATEGORIES_JSON, "utf-8")) as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.map((c: any) => ({
      id: String(c?.id ?? ""),
      name: String(c?.name ?? ""),
      icon: c?.icon ?? undefined,
      description: c?.description ?? undefined,
      children: asCategoryChildren(c?.children),
    }));
  } catch {
    return [];
  }
}

export function getAllProducts(): Product[] {
  try {
    const db = getDb();
    const rows = db.prepare("SELECT * FROM products").all();

    return rows.map((r: any) => {
      const tagsParsed = parseJson<unknown>(r.tags, []);
      const platformsParsed = parseJson<unknown>(r.platforms, []);
      return {
        id: String(r.id),
        name: String(r.name ?? ""),
        description: String(r.description ?? ""),
        category: r.category ?? undefined,
        categoryName: r.categoryName ?? undefined,
        subCategory: r.subCategory ?? undefined,
        tags: asStringArray(tagsParsed),
        platforms: asStringArray(platformsParsed),
        link: r.link ?? undefined,
        featured: Boolean(r.featured),
        actionText: r.actionText ?? undefined,
        releaseDate: r.releaseDate ?? undefined,
        logo: r.logo ?? undefined,
      };
    });
  } catch (err) {
    console.error("[catalog] getAllProducts: SQLite failed, using JSON fallback", err);
    return loadProductsFromJsonFallback();
  }
}

/** 产品大全与精选区排序（靠前优先；md-editor 与 yeditor 相邻，补发产品不置顶） */
export const PRODUCT_DISPLAY_ORDER: string[] = [
  "youyacao-game-studio",
  "supernatural-music",
  "youyacao-lito",
  "youyacao-zipzip",
  "youyacao-digicard",
  "youyacao-aimeigong",
  "softbid-ruanbiao",
  "youyacao-renjidun",
  "youyacao-cleaner",
  "youyacao-net-reviver",
  "youyacao-process-manager",
  "yacyer-gongxin-check",
  "youyacao-picture-viewer",
  "writing-hub",
  "yeditor",
  "youyacao-md-editor",
  "pushtool",
];

const FEATURED_ORDER = PRODUCT_DISPLAY_ORDER;

export function sortProductsForDisplay(products: Product[]): Product[] {
  const orderMap = new Map(PRODUCT_DISPLAY_ORDER.map((id, index) => [id, index]));
  return [...products].sort((a, b) => {
    const ia = orderMap.get(a.id) ?? 100;
    const ib = orderMap.get(b.id) ?? 100;
    if (ia !== ib) return ia - ib;
    return (a.name || "").localeCompare(b.name || "", "zh-CN");
  });
}

export function getFeaturedProducts(): Product[] {
  const list = getAllProducts().filter((p) => p.featured);
  const orderMap = new Map<string, number>(
    FEATURED_ORDER.map((id, index) => [id, index])
  );
  return list.sort((a, b) => {
    const ia = orderMap.get(a.id) ?? 100;
    const ib = orderMap.get(b.id) ?? 100;
    if (ia !== ib) return ia - ib;
    return (a.name || "").localeCompare(b.name || "", "zh-CN");
  });
}

export function getAllCategories(): Category[] {
  try {
    const db = getDb();
    const rows = db.prepare("SELECT * FROM categories").all();
    return rows.map((r: any) => ({
      id: String(r.id),
      name: String(r.name),
      icon: r.icon ?? undefined,
      description: r.description ?? undefined,
      children: asCategoryChildren(parseJson<unknown>(r.children, [])),
    }));
  } catch (err) {
    console.error("[catalog] getAllCategories: SQLite failed, using JSON fallback", err);
    return loadCategoriesFromJsonFallback();
  }
}

export function getCategoryParentOptions(): CategoryParentOption[] {
  return getAllCategories().map((c) => ({
    id: c.id,
    name: c.name,
  }));
}

export function getCategoryOptions(): CategoryOption[] {
  const list: CategoryOption[] = [];
  for (const parent of getAllCategories()) {
    for (const child of parent.children) {
      list.push({
        id: child.id,
        name: child.name,
        parentId: parent.id,
        parentName: parent.name,
      });
    }
  }
  return list;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function generateProductId(name: string): string {
  const base = slugify(name) || `product-${Date.now()}`;
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM products WHERE id = ?")
    .get(base) as { id: string } | undefined;
  if (!exists) return base;
  return `${base}-${Date.now()}`;
}

export function createProduct(input: ProductInput): Product {
  const db = getDb();
  const id = (input.id || "").trim() || generateProductId(input.name);
  const product: Product = {
    id,
    name: input.name.trim(),
    description: input.description.trim(),
    category: input.category?.trim() || undefined,
    categoryName: input.categoryName?.trim() || undefined,
    subCategory: input.subCategory?.trim() || undefined,
    tags: input.tags ?? [],
    platforms: input.platforms ?? [],
    link: input.link?.trim() || undefined,
    featured: Boolean(input.featured),
    actionText: input.actionText?.trim() || undefined,
    releaseDate: input.releaseDate?.trim() || undefined,
    logo: input.logo?.trim() || undefined,
  };

  db.prepare(`
      INSERT OR REPLACE INTO products
      (id, name, description, category, categoryName, subCategory, tags, platforms, link, featured, actionText, releaseDate, logo)
      VALUES (@id, @name, @description, @category, @categoryName, @subCategory, @tags, @platforms, @link, @featured, @actionText, @releaseDate, @logo)
    `).run({
    id: product.id,
    name: product.name,
    description: product.description,
    category: product.category ?? null,
    categoryName: product.categoryName ?? null,
    subCategory: product.subCategory ?? null,
    tags: JSON.stringify(product.tags),
    platforms: JSON.stringify(product.platforms),
    link: product.link ?? null,
    featured: product.featured ? 1 : 0,
    actionText: product.actionText ?? null,
    releaseDate: product.releaseDate ?? null,
    logo: product.logo ?? null,
  });

  return product;
}

export function updateProduct(id: string, input: ProductInput): Product | null {
  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM products WHERE id = ?")
    .get(id) as { id: string } | undefined;
  if (!existing) return null;

  const product: Product = {
    id: input.id?.trim() || id,
    name: String(input.name ?? "").trim(),
    description: String(input.description ?? "").trim(),
    category: input.category?.trim() || undefined,
    categoryName: input.categoryName?.trim() || undefined,
    subCategory: input.subCategory?.trim() || undefined,
    tags: input.tags ?? [],
    platforms: input.platforms ?? [],
    link: input.link?.trim() || undefined,
    featured: Boolean(input.featured),
    actionText: input.actionText?.trim() || undefined,
    releaseDate: input.releaseDate?.trim() || undefined,
    logo: input.logo?.trim() || undefined,
  };

  db.prepare(`
      UPDATE products
      SET
        id = @nextId,
        name = @name,
        description = @description,
        category = @category,
        categoryName = @categoryName,
        subCategory = @subCategory,
        tags = @tags,
        platforms = @platforms,
        link = @link,
        featured = @featured,
        actionText = @actionText,
        releaseDate = @releaseDate,
        logo = @logo
      WHERE id = @id
    `).run({
    id,
    nextId: product.id,
    name: product.name,
    description: product.description,
    category: product.category ?? null,
    categoryName: product.categoryName ?? null,
    subCategory: product.subCategory ?? null,
    tags: JSON.stringify(product.tags),
    platforms: JSON.stringify(product.platforms),
    link: product.link ?? null,
    featured: product.featured ? 1 : 0,
    actionText: product.actionText ?? null,
    releaseDate: product.releaseDate ?? null,
    logo: product.logo ?? null,
  });

  return product;
}

export function deleteProduct(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return result.changes > 0;
}

