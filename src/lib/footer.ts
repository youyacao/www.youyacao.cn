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
    wechat: string;
    qq: string;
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
    products: { title: "重点软件", links: [] },
    contact: {
      title: "联系我们",
      customerService: "",
      wechat: "",
      qq: "",
      businessCooperation: "",
      userGroup: "",
    },
    copyright: "优雅草科技 版权所有",
    icp: "",
    legalLinks: [],
  };
}

export function normalizeFooterData(raw: unknown): FooterData {
  const empty = getEmptyFooterData();
  if (!raw || typeof raw !== "object") return empty;

  const o = raw as Record<string, unknown>;
  const normalizeLinks = (v: unknown): FooterLink[] => {
    if (!Array.isArray(v)) return [];
    return v
      .filter((x) => x && typeof x === "object")
      .map((x) => {
        const l = x as Record<string, unknown>;
        return {
          label: typeof l.label === "string" ? l.label : "",
          href: typeof l.href === "string" ? l.href : "#",
        };
      });
  };

  const aboutUs = o.aboutUs && typeof o.aboutUs === "object" ? (o.aboutUs as Record<string, unknown>) : {};
  const productsBlock = o.products && typeof o.products === "object" ? (o.products as Record<string, unknown>) : {};
  const contact = o.contact && typeof o.contact === "object" ? (o.contact as Record<string, unknown>) : {};

  const legalLinks = normalizeLinks(o.legalLinks);
  const ensuredLegal: FooterLink[] = [];
  const pushUnique = (label: string, href: string) => {
    if (!ensuredLegal.some((l) => l.label === label)) {
      ensuredLegal.push({ label, href });
    }
  };

  // 强制校正：注册协议 / 隐私政策 / 站点地图
  for (const link of legalLinks) {
    if (link.label.includes("隐私")) {
      pushUnique("隐私政策", "/privacy");
    } else if (link.label.includes("注册") || link.label.includes("用户协议")) {
      pushUnique("注册协议", "/terms");
    } else if (link.label.includes("站点地图") || link.label.includes("网站地图")) {
      pushUnique("站点地图", "/sitemap");
    } else if (link.label.includes("关于")) {
      // 法律栏不再混入关于我们；关于我们在左侧栏目
      continue;
    } else if (link.href && link.href !== "#") {
      pushUnique(link.label, link.href);
    }
  }
  pushUnique("注册协议", "/terms");
  pushUnique("隐私政策", "/privacy");
  pushUnique("站点地图", "/sitemap");

  return {
    aboutUs: {
      title: typeof aboutUs.title === "string" ? aboutUs.title : empty.aboutUs.title,
      links: normalizeLinks(aboutUs.links),
    },
    products: {
      title: typeof productsBlock.title === "string" ? productsBlock.title : empty.products.title,
      links: normalizeLinks(productsBlock.links),
    },
    contact: {
      title: typeof contact.title === "string" ? contact.title : empty.contact.title,
      customerService:
        typeof contact.customerService === "string" ? contact.customerService : "",
      wechat:
        typeof contact.wechat === "string" ? contact.wechat : "微信：yikeyouyacao",
      qq: typeof contact.qq === "string" ? contact.qq : "QQ号：422108995",
      businessCooperation:
        typeof contact.businessCooperation === "string" ? contact.businessCooperation : "",
      userGroup: typeof contact.userGroup === "string" ? contact.userGroup : "",
    },
    copyright: typeof o.copyright === "string" ? o.copyright : empty.copyright,
    icp: typeof o.icp === "string" ? o.icp : "",
    legalLinks: ensuredLegal,
  };
}

export function getFooterData(): FooterData {
  try {
    const db = getDb();
    const row = db.prepare("SELECT data FROM footer WHERE id = 1").get() as
      | { data: string }
      | undefined;
    if (row?.data) {
      try {
        return normalizeFooterData(JSON.parse(row.data));
      } catch {
        return getEmptyFooterData();
      }
    }
  } catch {
    // Fallback: 以 json 兜底（例如首次启动、或数据库不可写的场景）
  }

  try {
    const content = fs.readFileSync(FOOTER_PATH, "utf-8");
    return normalizeFooterData(JSON.parse(content));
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
