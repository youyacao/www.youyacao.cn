import Link from "next/link";
import type { FooterData } from "@/lib/footer";

interface FooterContentProps {
  data: FooterData;
}

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function FooterContent({ data }: FooterContentProps) {
  return (
    <footer className="bg-tech-darker border-t border-tech-border text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-white mb-4">{data.aboutUs.title}</h4>
            <ul className="space-y-2">
              {data.aboutUs.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-tech-muted-light hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{data.products.title}</h4>
            <ul className="space-y-2">
              {data.products.links.map((link) => (
                <li key={link.label}>
                  {isExternalHref(link.href) ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-tech-muted-light hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-tech-muted-light hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">{data.contact.title}</h4>
            <ul className="space-y-2 text-tech-muted-light text-sm">
              <li>{data.contact.customerService}</li>
              {data.contact.wechat ? <li>{data.contact.wechat}</li> : null}
              {data.contact.qq ? <li>{data.contact.qq}</li> : null}
              <li>{data.contact.businessCooperation}</li>
              <li>{data.contact.userGroup}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">优雅草科技</h4>
            <p className="text-tech-muted-light text-sm leading-relaxed mb-4">
              代码为生计，文乐养灵魂。
              <br />
              构建属于创作者与技术爱好者的优质软件生态。
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-tech-muted-light hover:text-accent transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-tech-muted-light hover:text-accent transition-colors">
                  注册协议中心
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-tech-muted-light hover:text-accent transition-colors">
                  隐私政策中心
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-tech-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-tech-muted text-sm">
              © {new Date().getFullYear()} {data.copyright}
              {data.icp && <span className="ml-2">{data.icp}</span>}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {(data.legalLinks?.length
                ? data.legalLinks
                : [
                    { label: "注册协议", href: "/terms" },
                    { label: "隐私政策", href: "/privacy" },
                    { label: "站点地图", href: "/sitemap" },
                  ]
              ).map((link) => (
                <Link
                  key={link.label}
                  href={link.href || "#"}
                  className="text-tech-muted hover:text-accent text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom：版权、备案、正版授权、地址 */}
        <div className="mt-10 pt-8 border-t border-tech-border">
          <div className="flex flex-col items-center text-center gap-4">
            <p className="text-tech-muted text-sm">
              Copyright © 2015-2027 优雅草科技 | 国家高新技术企业：GR202251001737
            </p>
            <div className="flex flex-wrap gap-4 justify-center text-sm">
              <a
                href="http://beian.miit.gov.cn/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-tech-muted hover:text-accent transition-colors"
              >
                工信部蜀ICP备10036293号-7
              </a>
              <a
                href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=51011402000287"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-tech-muted hover:text-accent transition-colors"
              >
                川公网安备 51011402000287号
              </a>
            </div>
            <div className="flex gap-2 flex-wrap justify-center items-center">
              <a
                href="https://zhengban.youyacao.com/pc/query/result?keyword=%E4%BC%98%E9%9B%85%E8%8D%89"
                target="_blank"
                rel="noopener noreferrer"
                title="正版授权验证"
              >
                <img
                  src="https://zhengban.youyacao.com/static/red.png"
                  alt="正版授权"
                  className="h-8"
                />
              </a>
              <a
                href="https://zhengban.youyacao.com/pc/query/result?keyword=%E4%BC%98%E9%9B%85%E8%8D%89"
                target="_blank"
                rel="noopener noreferrer"
                title="正版授权验证"
              >
                <img
                  src="https://zhengban.youyacao.com/static/green.png"
                  alt="正版授权"
                  className="h-8"
                />
              </a>
            </div>
            <p className="text-[12px] leading-relaxed text-white/75 max-w-[980px]">
              办公地址：成都市青羊区光华北三路98号16栋9层905号D003号（自编号）。公司在2026年9月前会买好属于自己的写字楼，并且在两年内在青羊工业园里买一栋写字楼。
              <br />
              发展基地：成都市双流区大渡路33号。感谢2025年九江街道办蛟龙社区党群服务中心在企业发展阶段给予的大力支持与帮助，优雅草科技铭记于心。
            </p>
            <p className="text-tech-muted text-sm">
              © 成都市一颗优雅草科技有限公司 · 官方网站{" "}
              <a
                href="https://www.youyacao.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-inherit hover:text-accent transition-colors"
              >
                www.youyacao.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
