import "server-only";

import { getDb } from "@/lib/db";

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

function parseJson<T>(value: any, fallback: T): T {
  try {
    if (value == null) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function getAllProducts(): Product[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM products").all();

  return rows.map((r: any) => ({
    id: String(r.id),
    name: String(r.name),
    description: String(r.description),
    category: r.category ?? undefined,
    categoryName: r.categoryName ?? undefined,
    subCategory: r.subCategory ?? undefined,
    tags: parseJson<string[]>(r.tags, []),
    platforms: parseJson<string[]>(r.platforms, []),
    link: r.link ?? undefined,
    featured: Boolean(r.featured),
    actionText: r.actionText ?? undefined,
    releaseDate: r.releaseDate ?? undefined,
    logo: r.logo ?? undefined,
  }));
}

export function getFeaturedProducts(): Product[] {
  return getAllProducts().filter((p) => p.featured);
}

export function getAllCategories(): Category[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM categories").all();
  return rows.map((r: any) => ({
    id: String(r.id),
    name: String(r.name),
    icon: r.icon ?? undefined,
    description: r.description ?? undefined,
    children: parseJson<CategoryChild[]>(r.children, []),
  }));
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

