import fs from "fs";
import path from "path";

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

export function getFooterData(): FooterData {
  try {
    const content = fs.readFileSync(FOOTER_PATH, "utf-8");
    return JSON.parse(content);
  } catch {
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
}

export function saveFooterData(data: FooterData): void {
  fs.writeFileSync(FOOTER_PATH, JSON.stringify(data, null, 2), "utf-8");
}
