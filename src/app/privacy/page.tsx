import Link from "next/link";
import LegalDocLayout from "@/components/LegalDocLayout";
import {
  COMPANY_LEGAL_NAME,
  PRIVACY_CONTACT_EMAIL,
  getAllPrivacyPolicies,
} from "@/lib/privacy-policies";

export const metadata = {
  title: "隐私政策中心 - 优雅草软件大全",
  description:
    "优雅草科技各产品与官网的隐私政策说明。按软件分别告知信息收集、使用与保护方式。",
};

export default function PrivacyHubPage() {
  const policies = getAllPrivacyPolicies();

  return (
    <LegalDocLayout
      title="隐私政策中心"
      subtitle={`${COMPANY_LEGAL_NAME} 旗下各软件的数据处理方式并不相同：本地桌面工具、联网 AI 服务、可嵌入 SDK 等各有差异。请在下表选择对应产品，查看完整隐私政策。`}
      lastUpdated="2026-06-21"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "隐私政策" },
      ]}
    >
      <section className="mb-12 rounded-xl border border-tech-border bg-tech-card/40 p-6">
        <h2 className="text-lg font-semibold text-white mb-3">通用说明</h2>
        <ul className="space-y-2 text-tech-muted-light text-sm leading-relaxed">
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>
              我们坚持「能本地则本地、能少采则少采」；联网产品会在政策中明确说明上传内容与用途。
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>优雅草科技旗下产品<strong className="text-white/90">不接第三方广告</strong>，不以出售用户数据牟利。</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>
              隐私相关咨询：{PRIVACY_CONTACT_EMAIL}；官方用户交流群：929353806。
            </span>
          </li>
        </ul>
      </section>

      <h2 className="text-xl font-semibold text-white mb-6">按产品查看隐私政策</h2>
      <div className="grid gap-4">
        {policies.map((policy) => (
          <Link
            key={policy.id}
            href={`/privacy/${policy.id}`}
            className="group block rounded-2xl border border-tech-border bg-tech-card p-6 hover:border-accent/50 transition-colors card-hover"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-accent font-medium mb-1">{policy.productType}</p>
                <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                  {policy.productName}
                </h3>
                <p className="text-tech-muted-light text-sm mt-2 leading-relaxed line-clamp-2">
                  {policy.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {policy.dataTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded-full bg-tech-black border border-tech-border text-tech-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-accent text-sm font-medium shrink-0 group-hover:translate-x-0.5 transition-transform">
                查看完整政策 →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-tech-muted text-sm leading-relaxed">
        政策更新后，文内「最后更新」日期将同步调整。继续使用相关产品即表示您阅读并理解对应政策；若不同意，请停止使用并联系我们。
      </p>
    </LegalDocLayout>
  );
}
