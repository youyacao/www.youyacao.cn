import "server-only";

import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

function resolveDbPath(): string {
  return process.env.SQLITE_PATH || path.join(process.cwd(), "src", "data", "youyacao.sqlite");
}

let dbSingleton: Database.Database | null = null;
/** 与当前连接对应的库文件 mtime；文件被部署替换后需重连才能读到新数据 */
let dbSingletonMtimeMs = 0;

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

    CREATE TABLE IF NOT EXISTS catalog_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

/** 目录种子版本：变更后会把 products.json / footer.json 同步进 SQLite，避免首页仍跳旧下载地址 */
const CATALOG_SEED_VERSION = "2026-12-20-all-landing-pages";

function getCatalogMeta(database: Database.Database, key: string): string | null {
  try {
    const row = database
      .prepare("SELECT value FROM catalog_meta WHERE key = ?")
      .get(key) as { value: string } | undefined;
    return row?.value ?? null;
  } catch {
    return null;
  }
}

function setCatalogMeta(database: Database.Database, key: string, value: string) {
  database
    .prepare(
      `INSERT OR REPLACE INTO catalog_meta (key, value) VALUES (?, ?)`
    )
    .run(key, value);
}

function buildCategoryParentMap(categoriesJsonPath: string): Map<string, { id: string; name: string }> {
  const map = new Map<string, { id: string; name: string }>();
  try {
    const categories = readJsonFile<any[]>(categoriesJsonPath, []);
    for (const parent of categories) {
      const parentId = String(parent?.id ?? "");
      const parentName = String(parent?.name ?? "");
      for (const child of parent?.children ?? []) {
        const childId = String(child?.id ?? "");
        if (!childId) continue;
        map.set(childId, { id: parentId, name: parentName });
      }
    }
  } catch {
    // ignore
  }
  return map;
}

function seedProductsFromJson(
  database: Database.Database,
  productsJsonPath: string,
  categoryParentMap: Map<string, { id: string; name: string }>,
  mode: "replace" | "ignore"
): void {
  const products = readJsonFile<any[]>(productsJsonPath, []);
  if (!products.length) return;

  const insertKeyword = mode === "replace" ? "OR REPLACE" : "OR IGNORE";
  const stmt = database.prepare(`
    INSERT ${insertKeyword} INTO products
      (id, name, description, category, categoryName, subCategory, tags, platforms, link, featured, actionText, releaseDate, logo)
    VALUES
      (@id, @name, @description, @category, @categoryName, @subCategory, @tags, @platforms, @link, @featured, @actionText, @releaseDate, @logo)
  `);

  const tx = database.transaction((rows: any[]) => {
    for (const p of rows) {
      const inputCategoryChildId = String(p?.category ?? "");
      const parent = inputCategoryChildId
        ? categoryParentMap.get(inputCategoryChildId)
        : undefined;

      const categoryValue = parent?.id || (p?.category ?? null);
      const categoryNameValue = parent?.name || (p?.categoryName ?? null);

      stmt.run({
        id: String(p.id),
        name: String(p.name ?? ""),
        description: String(p.description ?? ""),
        category: categoryValue ?? null,
        categoryName: categoryNameValue ?? null,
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
  const categoryParentMap = buildCategoryParentMap(categoriesJsonPath);

  const catalogVersion = getCatalogMeta(database, "catalog_seed_version");
  const shouldRefreshCatalog = catalogVersion !== CATALOG_SEED_VERSION;

  if (productsCount === 0 || shouldRefreshCatalog) {
    // JSON 为目录源：覆盖同 id 产品，纠正旧下载链接 / 过期简介
    seedProductsFromJson(database, productsJsonPath, categoryParentMap, "replace");
  } else {
    // 如果数据库里产品数量不足（例如缺少部分默认产品），补齐缺失项但不覆盖已有内容
    const expectedProducts = readJsonFile<any[]>(productsJsonPath, []);
    if (expectedProducts.length > 0 && productsCount < expectedProducts.length) {
      seedProductsFromJson(database, productsJsonPath, categoryParentMap, "ignore");
    }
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

  if (footerCount === 0 || shouldRefreshCatalog) {
    const footer = readJsonFile<any>(footerJsonPath, null);
    database
      .prepare(`INSERT OR REPLACE INTO footer (id, data) VALUES (1, ?)`)
      .run(footer ? JSON.stringify(footer) : JSON.stringify({}));
  }

  if (shouldRefreshCatalog) {
    setCatalogMeta(database, "catalog_seed_version", CATALOG_SEED_VERSION);
  }
}

function statMtimeMs(filePath: string): number {
  try {
    return fs.statSync(filePath).mtimeMs;
  } catch {
    return 0;
  }
}

export function getDb() {
  const dbPath = resolveDbPath();
  const diskMtime = statMtimeMs(dbPath);

  if (dbSingleton && diskMtime !== dbSingletonMtimeMs) {
    try {
      dbSingleton.close();
    } catch {
      // ignore
    }
    dbSingleton = null;
  }

  if (dbSingleton) return dbSingleton;

  ensureDirExists(dbPath);
  dbSingleton = new Database(dbPath);
  initSchema(dbSingleton);
  seedIfEmpty(dbSingleton);
  dbSingletonMtimeMs = statMtimeMs(dbPath);
  return dbSingleton;
}

export function syncMissingProductsFromJson(): void {
  const db = getDb();
  const productsCount = (db.prepare("SELECT COUNT(*) as c FROM products").get() as any).c as number;

  const productsJsonPath = path.join(process.cwd(), "src", "data", "products.json");
  const categoriesJsonPath = path.join(process.cwd(), "src", "data", "categories.json");

  const expectedProducts = readJsonFile<any[]>(productsJsonPath, []);
  if (!expectedProducts.length) return;

  if (productsCount < expectedProducts.length) {
    const categoryParentMap = buildCategoryParentMap(categoriesJsonPath);
    seedProductsFromJson(db, productsJsonPath, categoryParentMap, "ignore");
  }
}

