import Link from "next/link";
import type { ReactNode } from "react";

type LegalDocLayoutProps = {
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  breadcrumbs?: { label: string; href?: string }[];
  children: ReactNode;
};

export default function LegalDocLayout({
  title,
  subtitle,
  lastUpdated,
  breadcrumbs,
  children,
}: LegalDocLayoutProps) {
  return (
    <div className="min-h-screen">
      <div className="border-b border-tech-border bg-tech-darker py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="flex flex-wrap items-center gap-2 text-sm text-tech-muted mb-4">
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span className="text-tech-muted/50">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-accent transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-tech-muted-light">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{title}</h1>
          {subtitle && (
            <p className="text-tech-muted-light text-lg leading-relaxed max-w-3xl">{subtitle}</p>
          )}
          {lastUpdated && (
            <p className="text-tech-muted text-sm mt-3">最后更新：{lastUpdated}</p>
          )}
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">{children}</div>
    </div>
  );
}
