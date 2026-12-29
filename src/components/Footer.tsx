import FooterContent from "./FooterContent";
import { getFooterData } from "@/lib/footer";
import type { FooterData } from "@/lib/footer";

export default function Footer() {
  // 如果 footer 数据源（SQLite / JSON）异常，不要让整站 500
  try {
    const footerData = getFooterData();
    return <FooterContent data={footerData} />;
  } catch {
    const empty: FooterData = {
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
      copyright: "",
      icp: "",
      legalLinks: [],
    };
    return <FooterContent data={empty} />;
  }
}
