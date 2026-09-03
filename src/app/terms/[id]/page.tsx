import Link from "next/link";
import { notFound } from "next/navigation";
import LegalDocLayout from "@/components/LegalDocLayout";
import UserAgreementBody from "@/components/UserAgreementBody";
import {
  COMPANY_LEGAL_NAME,
  getUserAgreementById,
  getUserAgreementIds,
} from "@/lib/user-agreements";

type PageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return getUserAgreementIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: PageProps) {
  const agreement = getUserAgreementById(params.id);
  if (!agreement) return { title: "用户协议 - 优雅草软件大全" };
  return {
    title: `${agreement.productName} - 用户协议 - 优雅草软件大全`,
    description: agreement.summary,
  };
}

export default function TermsDetailPage({ params }: PageProps) {
  const agreement = getUserAgreementById(params.id);
  if (!agreement) notFound();

  return (
    <LegalDocLayout
      title={`${agreement.productName} · 用户协议`}
      subtitle={`本协议由 ${COMPANY_LEGAL_NAME} 制定，请在使用该产品前仔细阅读。`}
      lastUpdated={agreement.lastUpdated}
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "注册协议", href: "/terms" },
        { label: agreement.productName },
      ]}
    >
      <UserAgreementBody agreement={agreement} />
      <div className="mt-12 pt-8 border-t border-tech-border flex flex-col sm:flex-row gap-4 justify-between">
        <Link href="/terms" className="text-accent hover:text-accent-hover text-sm font-medium">
          ← 返回注册协议中心
        </Link>
        <Link
          href={`/privacy/${agreement.id}`}
          className="text-tech-muted-light hover:text-accent text-sm transition-colors"
        >
          查看对应隐私政策 →
        </Link>
      </div>
    </LegalDocLayout>
  );
}
