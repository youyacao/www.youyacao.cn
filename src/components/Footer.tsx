import FooterContent from "./FooterContent";
import { getFooterData } from "@/lib/footer";

export default function Footer() {
  const footerData = getFooterData();
  return <FooterContent data={footerData} />;
}
