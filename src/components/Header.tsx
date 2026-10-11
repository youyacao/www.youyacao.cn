"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_PRODUCTS } from "@/lib/nav-products";
import { MEIGONG_URL } from "@/lib/site-constants";

const FEATURED_NAV_ID = "youyacao-aimeigong";

const navLinks = [
  { label: "产品大全", href: "/products" },
  { label: "关于我们", href: "/about" },
  { label: "隐私政策", href: "/privacy" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-tech-black/95 backdrop-blur border-b border-tech-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-bold text-accent group-hover:text-accent-hover transition-colors">
              优雅草
            </span>
            <span className="text-tech-muted-light text-sm hidden sm:inline">
              软件大全
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-accent font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* 产品下拉：默认显示 AI 美工，悬停展开其他 */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <a
                href={MEIGONG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-400/15 border border-violet-400/45 text-violet-300 font-semibold text-sm hover:bg-violet-400/25 transition-colors"
              >
                AI美工
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${productsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              {productsOpen && (
                <div className="absolute right-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-xl border border-tech-border bg-tech-darker shadow-xl shadow-black/40 py-2 overflow-hidden">
                    {NAV_PRODUCTS.map((item) => {
                      const isFooterLink = item.id === "all-products";
                      const className = isFooterLink
                        ? "block px-4 py-2.5 text-sm text-accent hover:bg-tech-card border-t border-tech-border"
                        : `block px-4 py-2.5 hover:bg-tech-card transition-colors ${
                            item.id === FEATURED_NAV_ID
                              ? "bg-violet-400/10 border-b border-tech-border"
                              : ""
                          }`;
                      const labelClass = isFooterLink
                        ? undefined
                        : `block text-sm font-medium ${
                            item.id === FEATURED_NAV_ID
                              ? "text-violet-300"
                              : "text-gray-200"
                          }`;
                      const body = isFooterLink ? (
                        item.label
                      ) : (
                        <>
                          <span className={labelClass}>{item.label}</span>
                          {item.desc && (
                            <span className="block text-xs text-tech-muted mt-0.5">
                              {item.desc}
                            </span>
                          )}
                        </>
                      );

                      return item.external ? (
                        <a
                          key={item.id}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {body}
                        </a>
                      ) : (
                        <Link key={item.id} href={item.href} className={className}>
                          {body}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <button
            className="md:hidden p-2 text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="菜单"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-tech-border">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-gray-300 hover:bg-tech-card hover:text-accent rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <p className="px-4 pt-3 pb-1 text-xs text-tech-muted uppercase tracking-wider">
                产品入口
              </p>
              {NAV_PRODUCTS.map((item) => {
                const isFooterLink = item.id === "all-products";
                const className = isFooterLink
                  ? "mx-2 px-4 py-2 text-accent text-sm"
                  : `mx-2 px-4 py-2 rounded-lg text-sm ${
                      item.id === FEATURED_NAV_ID
                        ? "bg-violet-400/15 border border-violet-400/40 text-violet-300 font-semibold"
                        : "text-gray-300 hover:bg-tech-card"
                    }`;
                return item.external ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={className}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
