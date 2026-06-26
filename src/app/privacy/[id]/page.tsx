import Link from "next/link";
import { notFound } from "next/navigation";
import LegalDocLayout from "@/components/LegalDocLayout";
import PrivacyPolicyBody from "@/components/PrivacyPolicyBody";
import {
  COMPANY_LEGAL_NAME,
  getPrivacyPolicyById,
  getPrivacyPolicyIds,
} from "@/lib/privacy-policies";

type PageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return getPrivacyPolicyIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: PageProps) {
  const policy = getPrivacyPolicyById(params.id);
  if (!policy) {
    return { title: "隐私政策 - 优雅草软件大全" };
  }
  return {
    title: `${policy.productName} - 隐私政策 - 优雅草软件大全`,
    description: policy.summary,
  };
}

export default function PrivacyDetailPage({ params }: PageProps) {
  const policy = getPrivacyPolicyById(params.id);
  if (!policy) notFound();

  return (
    <LegalDocLayout
      title={`${policy.productName} · 隐私政策`}
      subtitle={`本政策由 ${COMPANY_LEGAL_NAME} 制定，专门说明该产品/服务的个人信息与数据处理方式。`}
      lastUpdated={policy.lastUpdated}
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "隐私政策", href: "/privacy" },
        { label: policy.productName },
      ]}
    >
      <PrivacyPolicyBody policy={policy} />

      <div className="mt-12 pt-8 border-t border-tech-border flex flex-col sm:flex-row gap-4 justify-between">
        <Link href="/privacy" className="text-accent hover:text-accent-hover text-sm font-medium">
          ← 返回隐私政策中心
        </Link>
        <Link href="/about" className="text-tech-muted-light hover:text-accent text-sm transition-colors">
          了解优雅草科技 →
        </Link>
      </div>
    </LegalDocLayout>
  );
}
