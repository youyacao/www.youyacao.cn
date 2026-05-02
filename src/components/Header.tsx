"use client";

import Link from "next/link";
import { useState } from "react";

import { YOUYACAO_VIEWER_DOWNLOAD_URL } from "@/lib/site-constants";

const navLinks = [
  { label: "首页", href: "/" },
  { label: "产品大全", href: "/products" },
  { label: "关于我们", href: "/about" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-tech-black/95 backdrop-blur border-b border-tech-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-bold text-accent group-hover:text-accent-hover transition-colors">
              优雅草
            </span>
            <span className="text-tech-muted-light text-sm hidden sm:inline">
              软件大全
            </span>
          </Link>

          {/* Desktop Nav */}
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
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-accent/15 border border-accent/40 text-accent font-semibold text-sm hover:bg-accent/25 hover:border-accent/60 transition-colors"
            >
              免费看图软件
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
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

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-tech-border">
            <div className="flex flex-col gap-2">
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
              <a
                href={YOUYACAO_VIEWER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 mx-2 rounded-lg bg-accent/15 border border-accent/40 text-accent font-semibold text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                免费看图软件 · 下载
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
