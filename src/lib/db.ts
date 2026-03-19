import "server-only";

import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DB_PATH =
  process.env.SQLITE_PATH || path.join(process.cwd(), "src", "data", "youyacao.sqlite");

let dbSingleton: Database.Database | null = null;

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content) as T;
  } catch {
    return fallback;
  }
}

function ensureDirExists(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function initSchema(database: Database.Database) {
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT,
      categoryName TEXT,
      subCategory TEXT,
      tags TEXT NOT NULL,
      platforms TEXT NOT NULL,
      link TEXT,
      featured INTEGER NOT NULL DEFAULT 0,
      actionText TEXT,
      releaseDate TEXT,
      logo TEXT
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT,
      description TEXT,
      children TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS footer (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL
    );
  `);
}

function seedIfEmpty(database: Database.Database) {
  const productsCount = (database
    .prepare("SELECT COUNT(*) as c FROM products")
    .get() as any).c as number;
  const categoriesCount = (database
    .prepare("SELECT COUNT(*) as c FROM categories")
    .get() as any).c as number;
  const footerCount = (database
    .prepare("SELECT COUNT(*) as c FROM footer WHERE id = 1")
    .get() as any).c as number;

  const productsJsonPath = path.join(process.cwd(), "src", "data", "products.json");
  const categoriesJsonPath = path.join(process.cwd(), "src", "data", "categories.json");
  const footerJsonPath = path.join(process.cwd(), "src", "data", "footer.json");

  if (productsCount === 0) {
    const products = readJsonFile<any[]>(productsJsonPath, []);
    const stmt = database.prepare(`
      INSERT OR REPLACE INTO products
      (id, name, description, category, categoryName, subCategory, tags, platforms, link, featured, actionText, releaseDate, logo)
      VALUES (@id, @name, @description, @category, @categoryName, @subCategory, @tags, @platforms, @link, @featured, @actionText, @releaseDate, @logo)
    `);

    const tx = database.transaction((rows: any[]) => {
      for (const p of rows) {
        stmt.run({
          id: String(p.id),
          name: String(p.name ?? ""),
          description: String(p.description ?? ""),
          category: p.category ?? null,
          categoryName: p.categoryName ?? null,
          subCategory: p.subCategory ?? null,
          tags: JSON.stringify(p.tags ?? []),
          platforms: JSON.stringify(p.platforms ?? []),
          link: p.link ?? null,
          featured: p.featured ? 1 : 0,
          actionText: p.actionText ?? null,
          releaseDate: p.releaseDate ?? null,
          logo: p.logo ?? null,
        });
      }
    });
    tx(products);
  }

  if (categoriesCount === 0) {
    const categories = readJsonFile<any[]>(categoriesJsonPath, []);
    const stmt = database.prepare(`
      INSERT OR REPLACE INTO categories
      (id, name, icon, description, children)
      VALUES (@id, @name, @icon, @description, @children)
    `);

    const tx = database.transaction((rows: any[]) => {
      for (const c of rows) {
        stmt.run({
          id: String(c.id),
          name: String(c.name ?? ""),
          icon: c.icon ?? null,
          description: c.description ?? null,
          children: JSON.stringify(c.children ?? []),
        });
      }
    });
    tx(categories);
  }

  if (footerCount === 0) {
    const footer = readJsonFile<any>(footerJsonPath, null);
    database
      .prepare(`INSERT OR REPLACE INTO footer (id, data) VALUES (1, ?)`)
      .run(footer ? JSON.stringify(footer) : JSON.stringify({}));
  }
}

export function getDb() {
  if (dbSingleton) return dbSingleton;
  ensureDirExists(DB_PATH);
  dbSingleton = new Database(DB_PATH);
  initSchema(dbSingleton);
  seedIfEmpty(dbSingleton);
  return dbSingleton;
}

