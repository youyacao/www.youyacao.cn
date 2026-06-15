"use client";

import Link from "next/link";
import { useState } from "react";

import {
  GONGXIN_CHECK_URL_H5,
  GONGXIN_CHECK_URL_PC,
  YOUYACAO_NET_REVIVER_DOWNLOAD_URL,
  YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL,
  YOUYACAO_VIEWER_DOWNLOAD_URL,
} from "@/lib/site-constants";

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
            <div className="flex items-center gap-2">
              <a
                href={YOUYACAO_NET_REVIVER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/45 text-sky-300 font-semibold text-sm hover:bg-sky-500/30 transition-colors"
                title="优雅草断网急救箱 · 最新发布"
              >
                断网急救箱
              </a>
              <a
                href={YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 font-semibold text-sm hover:bg-emerald-500/30 transition-colors"
                title="优雅草进程管理器"
              >
                进程管理器
              </a>
              <div className="flex rounded-lg border border-accent/45 overflow-hidden shadow-sm shadow-accent/10">
                <a
                  href={GONGXIN_CHECK_URL_PC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 text-xs font-semibold bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
                  title="公信查 PC 网页端"
                >
                  公信查·PC
                </a>
                <a
                  href={GONGXIN_CHECK_URL_H5}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 text-xs font-semibold bg-tech-card text-accent hover:bg-accent/15 border-l border-accent/30 transition-colors"
                  title="公信查 手机 H5"
                >
                  手机
                </a>
              </div>
              <a
                href={YOUYACAO_VIEWER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-accent/15 border border-accent/40 text-accent font-semibold text-sm hover:bg-accent/25 hover:border-accent/60 transition-colors"
              >
                免费看图软件
              </a>
            </div>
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
                href={YOUYACAO_NET_REVIVER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 mx-2 rounded-lg bg-sky-500/20 border border-sky-400/45 text-sky-300 font-semibold text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                断网急救箱 · 下载（最新）
              </a>
              <a
                href={YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 mx-2 rounded-lg bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 font-semibold text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                进程管理器 · 下载
              </a>
              <div className="flex gap-2 mx-2">
                <a
                  href={GONGXIN_CHECK_URL_PC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 rounded-lg bg-accent/20 border border-accent/45 text-accent font-semibold text-center text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  公信查 · PC
                </a>
                <a
                  href={GONGXIN_CHECK_URL_H5}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 rounded-lg bg-tech-card border border-accent/40 text-accent font-semibold text-center text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  公信查 · 手机
                </a>
              </div>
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
