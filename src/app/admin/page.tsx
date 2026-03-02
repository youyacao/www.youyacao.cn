"use client";

import { useState, useEffect } from "react";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterData {
  aboutUs: {
    title: string;
    links: FooterLink[];
  };
  products: {
    title: string;
    links: FooterLink[];
  };
  contact: {
    title: string;
    customerService: string;
    businessCooperation: string;
    userGroup: string;
  };
  copyright: string;
  icp: string;
  legalLinks: FooterLink[];
}

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [data, setData] = useState<FooterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/check")
      .then((res) => res.json())
      .then((json) => {
        setAuthenticated(!!json.ok);
        setAuthChecked(true);
      })
      .catch(() => {
        setAuthChecked(true);
      });
  }, []);

  useEffect(() => {
    if (!authenticated) {
      setLoading(false);
      return;
    }
    fetch("/api/footer")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setMessage({ type: "error", text: "加载失败" }))
      .finally(() => setLoading(false));
  }, [authenticated]);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/footer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setMessage({ type: "success", text: "保存成功" });
      } else {
        const err = await res.json();
        setMessage({ type: "error", text: err.error || "保存失败" });
      }
    } catch {
      setMessage({ type: "error", text: "保存失败" });
    } finally {
      setSaving(false);
    }
  };

  const getLinks = (section: "aboutUs" | "products" | "legalLinks") => {
    if (!data) return [];
    if (section === "legalLinks") return data.legalLinks;
    return data[section].links;
  };

  const updateLink = (
    section: "aboutUs" | "products" | "legalLinks",
    index: number,
    field: "label" | "href",
    value: string
  ) => {
    if (!data) return;
    const links = [...getLinks(section)];
    links[index] = { ...links[index], [field]: value };
    if (section === "legalLinks") {
      setData({ ...data, legalLinks: links });
    } else {
      setData({ ...data, [section]: { ...data[section], links } });
    }
  };

  const addLink = (section: "aboutUs" | "products" | "legalLinks") => {
    if (!data) return;
    const links = [...getLinks(section), { label: "", href: "" }];
    if (section === "legalLinks") {
      setData({ ...data, legalLinks: links });
    } else {
      setData({ ...data, [section]: { ...data[section], links } });
    }
  };

  const removeLink = (
    section: "aboutUs" | "products" | "legalLinks",
    index: number
  ) => {
    if (!data) return;
    const links = getLinks(section).filter((_, i) => i !== index);
    if (section === "legalLinks") {
      setData({ ...data, legalLinks: links });
    } else {
      setData({ ...data, [section]: { ...data[section], links } });
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setAuthenticated(true);
      } else {
        setLoginError(json.error || "登录失败");
      }
    } catch {
      setLoginError("登录失败");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  if (!authChecked || (authenticated && loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-8">
          <h1 className="text-xl font-bold text-elegant-forest mb-2">后台登录</h1>
          <p className="text-gray-500 text-sm mb-6">请使用管理员账号登录</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">账号</label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="admin"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">密码</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-elegant-grass text-white hover:bg-elegant-mint"
            >
              登录
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-red-500">加载失败</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-elegant-forest mb-2">
                后台管理 - 底部文字内容
              </h1>
              <p className="text-gray-500">编辑网站底部显示的文字内容</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-elegant-grass"
            >
              退出登录
            </button>
          </div>

          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* 关于我们 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-elegant-grass mb-4">
              关于我们
            </h2>
            <div className="space-y-3">
              {data.aboutUs.links.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("aboutUs", i, "label", e.target.value)
                    }
                    placeholder="链接文字"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("aboutUs", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <button
                    onClick={() => removeLink("aboutUs", i)}
                    className="text-red-500 hover:text-red-700 px-2"
                  >
                    删除
                  </button>
                </div>
              ))}
              <button
                onClick={() => addLink("aboutUs")}
                className="text-elegant-grass hover:text-elegant-mint text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 旗下软件 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-elegant-grass mb-4">
              旗下软件
            </h2>
            <div className="space-y-3">
              {data.products.links.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("products", i, "label", e.target.value)
                    }
                    placeholder="软件名称"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("products", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <button
                    onClick={() => removeLink("products", i)}
                    className="text-red-500 hover:text-red-700 px-2"
                  >
                    删除
                  </button>
                </div>
              ))}
              <button
                onClick={() => addLink("products")}
                className="text-elegant-grass hover:text-elegant-mint text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 联系我们 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-elegant-grass mb-4">
              联系我们
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  在线客服
                </label>
                <input
                  type="text"
                  value={data.contact.customerService}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contact: {
                        ...data.contact,
                        customerService: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  商务合作
                </label>
                <input
                  type="text"
                  value={data.contact.businessCooperation}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contact: {
                        ...data.contact,
                        businessCooperation: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  用户交流群
                </label>
                <input
                  type="text"
                  value={data.contact.userGroup}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contact: {
                        ...data.contact,
                        userGroup: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* 版权与备案 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-elegant-grass mb-4">
              版权与备案
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  版权信息
                </label>
                <input
                  type="text"
                  value={data.copyright}
                  onChange={(e) =>
                    setData({ ...data, copyright: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  ICP备案号（可选）
                </label>
                <input
                  type="text"
                  value={data.icp}
                  onChange={(e) => setData({ ...data, icp: e.target.value })}
                  placeholder="如：京ICP备xxx号"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* 法律链接 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-elegant-grass mb-4">
              法律链接
            </h2>
            <div className="space-y-3">
              {data.legalLinks.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("legalLinks", i, "label", e.target.value)
                    }
                    placeholder="链接文字"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("legalLinks", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <button
                    onClick={() => removeLink("legalLinks", i)}
                    className="text-red-500 hover:text-red-700 px-2"
                  >
                    删除
                  </button>
                </div>
              ))}
              <button
                onClick={() => addLink("legalLinks")}
                className="text-elegant-grass hover:text-elegant-mint text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 保存按钮 */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <a
              href="/"
              className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              返回首页
            </a>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 rounded-lg bg-elegant-grass text-white hover:bg-elegant-mint disabled:opacity-50"
            >
              {saving ? "保存中..." : "保存"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
