import Link from "next/link";
import LegalDocLayout from "@/components/LegalDocLayout";
import {
  AGREEMENT_CONTACT_EMAIL,
  COMPANY_LEGAL_NAME,
  getAllUserAgreements,
} from "@/lib/user-agreements";

export const metadata = {
  title: "注册协议 / 用户协议中心 - 优雅草软件大全",
  description:
    "优雅草科技各产品用户协议与注册条款一览。请按软件分别阅读完整协议。",
};

export default function TermsHubPage() {
  const agreements = getAllUserAgreements();

  return (
    <LegalDocLayout
      title="注册协议 / 用户协议中心"
      subtitle={`${COMPANY_LEGAL_NAME} 旗下各软件与平台的使用条款并不相同。请选择对应产品查看完整用户协议；隐私相关请前往隐私政策中心。`}
      lastUpdated="2026-08-27"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "注册协议" },
      ]}
    >
      <section className="mb-10 rounded-xl border border-tech-border bg-tech-card/40 p-6">
        <p className="text-tech-muted-light text-sm leading-relaxed">
          下载、安装、注册或使用任一产品前，请仔细阅读该产品的用户协议与{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            隐私政策
          </Link>
          。咨询：{AGREEMENT_CONTACT_EMAIL}。
        </p>
      </section>

      <h2 className="text-xl font-semibold text-white mb-6">按产品查看用户协议</h2>
      <div className="grid gap-4">
        {agreements.map((item) => (
          <Link
            key={item.id}
            href={`/terms/${item.id}`}
            className="group block rounded-2xl border border-tech-border bg-tech-card p-6 hover:border-accent/50 transition-colors card-hover"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-accent font-medium mb-1">{item.productType}</p>
                <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                  {item.productName}
                </h3>
                <p className="text-tech-muted-light text-sm mt-2 leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
              </div>
              <span className="text-accent text-sm font-medium shrink-0">查看协议 →</span>
            </div>
          </Link>
        ))}
      </div>
    </LegalDocLayout>
  );
}
