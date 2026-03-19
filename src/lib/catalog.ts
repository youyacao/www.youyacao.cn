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

