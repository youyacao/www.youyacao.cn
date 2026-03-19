import fs from "fs";
import path from "path";

import { getDb } from "@/lib/db";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterData {
  aboutUs: {
    title: string;
    links: FooterLink[];
  };
  products: {
    title: string;
    links: FooterLink[];
  };
  contact: {
    title: string;
    customerService: string;
    businessCooperation: string;
    userGroup: string;
  };
  copyright: string;
  icp: string;
  legalLinks: FooterLink[];
}

const FOOTER_PATH = path.join(process.cwd(), "src", "data", "footer.json");

function getEmptyFooterData(): FooterData {
  return {
    aboutUs: { title: "关于我们", links: [] },
    products: { title: "旗下软件", links: [] },
    contact: {
      title: "联系我们",
      customerService: "",
      businessCooperation: "",
      userGroup: "",
    },
    copyright: "优雅草科技 版权所有",
    icp: "",
    legalLinks: [],
  };
}

export function getFooterData(): FooterData {
  try {
    const db = getDb();
    const row = db.prepare("SELECT data FROM footer WHERE id = 1").get() as
      | { data: string }
      | undefined;
    if (row?.data) return JSON.parse(row.data) as FooterData;
  } catch {
    // Fallback: 以 json 兜底（例如首次启动、或数据库不可写的场景）
  }

  try {
    const content = fs.readFileSync(FOOTER_PATH, "utf-8");
    return JSON.parse(content) as FooterData;
  } catch {
    return getEmptyFooterData();
  }
}

export function saveFooterData(data: FooterData): void {
  const db = getDb();
  db.prepare(`INSERT OR REPLACE INTO footer (id, data) VALUES (1, ?)`).run(
    JSON.stringify(data)
  );
}
