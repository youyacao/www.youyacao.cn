import Link from "next/link";
import type { FooterData } from "@/lib/footer";

interface FooterContentProps {
  data: FooterData;
}

export default function FooterContent({ data }: FooterContentProps) {
  return (
    <footer className="bg-elegant-forest text-elegant-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 关于我们 */}
          <div>
            <h4 className="font-semibold text-white mb-4">{data.aboutUs.title}</h4>
            <ul className="space-y-2">
              {data.aboutUs.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-elegant-cream/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 旗下软件 */}
          <div>
            <h4 className="font-semibold text-white mb-4">{data.products.title}</h4>
            <ul className="space-y-2">
              {data.products.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-elegant-cream/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系我们 */}
          <div>
            <h4 className="font-semibold text-white mb-4">{data.contact.title}</h4>
            <ul className="space-y-2 text-elegant-cream/80 text-sm">
              <li>{data.contact.customerService}</li>
              <li>{data.contact.businessCooperation}</li>
              <li>{data.contact.userGroup}</li>
            </ul>
          </div>

          {/* 品牌 */}
          <div>
            <h4 className="font-semibold text-white mb-4">优雅草科技</h4>
            <p className="text-elegant-cream/80 text-sm leading-relaxed">
              代码为生计，文乐养灵魂。
              <br />
              构建属于创作者与技术爱好者的优质软件生态。
            </p>
          </div>
        </div>

        {/* 底部栏 */}
        <div className="mt-12 pt-8 border-t border-elegant-cream/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-elegant-cream/70 text-sm">
              © {new Date().getFullYear()} {data.copyright}
              {data.icp && <span className="ml-2">{data.icp}</span>}
            </p>
            <div className="flex gap-6">
              {data.legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-elegant-cream/70 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
