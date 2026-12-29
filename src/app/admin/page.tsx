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
    wechat: string;
    qq: string;
    businessCooperation: string;
    userGroup: string;
  };
  copyright: string;
  icp: string;
  legalLinks: FooterLink[];
}

interface ProductItem {
  id: string;
  name: string;
  description: string;
  category?: string;
  categoryName?: string;
  subCategory?: string;
  tags: string[];
  platforms: string[];
  link?: string;
  featured: boolean;
  actionText?: string;
  releaseDate?: string;
  logo?: string;
}

interface CategoryOption {
  id: string;
  name: string;
}

interface ProductFormData {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryName: string;
  subCategory: string;
  tags: string;
  platforms: string[];
  link: string;
  featured: boolean;
  actionText: string;
  releaseDate: string;
  logo: string;
}

const EMPTY_FOOTER_DATA: FooterData = {
  aboutUs: { title: "关于我们", links: [] },
  products: { title: "重点软件", links: [] },
  contact: {
    title: "联系我们",
    customerService: "",
    wechat: "",
    qq: "",
    businessCooperation: "",
    userGroup: "",
  },
  copyright: "",
  icp: "",
  legalLinks: [],
};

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
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<CategoryOption[]>([]);
  const [platformOptions, setPlatformOptions] = useState<string[]>([]);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productSaving, setProductSaving] = useState(false);
  const [productMessage, setProductMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [syncingProducts, setSyncingProducts] = useState(false);
  const [productForm, setProductForm] = useState<ProductFormData>({
    id: "",
    name: "",
    description: "",
    category: "",
    categoryName: "",
    subCategory: "",
    tags: "",
    platforms: [],
    link: "",
    featured: false,
    actionText: "",
    releaseDate: "",
    logo: "",
  });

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
    Promise.all([
      fetch("/api/footer")
        .then((res) => res.json())
        .then((json) => setData(json)),
      fetch("/api/admin/products")
        .then((res) => res.json())
        .then((json) => {
          setProducts(Array.isArray(json.items) ? json.items : []);
          setCategoryOptions(
            Array.isArray(json.categoryParentOptions) ? json.categoryParentOptions : []
          );
          setPlatformOptions(Array.isArray(json.platformOptions) ? json.platformOptions : []);
        }),
    ])
      .catch(() => setMessage({ type: "error", text: "加载失败" }))
      .finally(() => setLoading(false));
  }, [authenticated]);

  const handleSave = async () => {
    if (!data) {
      setMessage({ type: "error", text: "页脚数据未加载完成，无法保存" });
      return;
    }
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
    setProducts([]);
    setCategoryOptions([]);
    setPlatformOptions([]);
    setEditingProductId(null);
  };

  const handleProductInput = (
    field: keyof ProductFormData,
    value: string | boolean
  ) => {
    setProductForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetProductForm = () => {
    setProductForm({
      id: "",
      name: "",
      description: "",
      category: "",
      categoryName: "",
      subCategory: "",
      tags: "",
      platforms: [],
      link: "",
      featured: false,
      actionText: "",
      releaseDate: "",
      logo: "",
    });
    setEditingProductId(null);
  };

  const refreshProducts = async () => {
    const res = await fetch("/api/admin/products");
    const json = await res.json();
    setProducts(Array.isArray(json.items) ? json.items : []);
    setCategoryOptions(
      Array.isArray(json.categoryParentOptions) ? json.categoryParentOptions : []
    );
    setPlatformOptions(Array.isArray(json.platformOptions) ? json.platformOptions : []);
  };

  const applyParentCategory = (parentCategoryId: string) => {
    const option = categoryOptions.find((c) => c.id === parentCategoryId);
    if (!option) {
      setProductForm((prev) => ({
        ...prev,
        category: "",
        categoryName: "",
      }));
      return;
    }
    setProductForm((prev) => ({
      ...prev,
      category: option.id,
      categoryName: option.name,
    }));
  };

  const togglePlatform = (platform: string) => {
    setProductForm((prev) => {
      const has = prev.platforms.includes(platform);
      return {
        ...prev,
        platforms: has
          ? prev.platforms.filter((p) => p !== platform)
          : [...prev.platforms, platform],
      };
    });
  };

  const startEditProduct = (item: ProductItem) => {
    setEditingProductId(item.id);
    const matchedParent = categoryOptions.find(
      (o) => o.id === item.category || o.name === item.categoryName
    );
    setProductForm({
      id: item.id,
      name: item.name || "",
      description: item.description || "",
      category: matchedParent?.id || item.category || "",
      categoryName: matchedParent?.name || item.categoryName || "",
      subCategory: item.subCategory || "",
      tags: item.tags.join(","),
      platforms: item.platforms || [],
      link: item.link || "",
      featured: item.featured,
      actionText: item.actionText || "",
      releaseDate: item.releaseDate || "",
      logo: item.logo || "",
    });
    setProductMessage(null);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("确认删除这个产品吗？")) return;
    setProductMessage(null);
    try {
      const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setProductMessage({ type: "error", text: json.error || "删除失败" });
        return;
      }
      if (editingProductId === id) resetProductForm();
      setProductMessage({ type: "success", text: "产品已删除" });
      await refreshProducts();
    } catch {
      setProductMessage({ type: "error", text: "删除失败" });
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductSaving(true);
    setProductMessage(null);
    try {
      const payload = {
        ...productForm,
        tags: productForm.tags,
        platforms: productForm.platforms,
      };
      const res = await fetch("/api/admin/products", {
        method: editingProductId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingProductId ? { ...payload, targetId: editingProductId } : payload
        ),
      });
      const json = await res.json();
      if (!res.ok) {
        setProductMessage({
          type: "error",
          text: json.error || "新增产品失败",
        });
        return;
      }
      setProductMessage({
        type: "success",
        text: editingProductId ? "产品已更新" : "产品已新增",
      });
      resetProductForm();
      await refreshProducts();
    } catch {
      setProductMessage({ type: "error", text: editingProductId ? "更新产品失败" : "新增产品失败" });
    } finally {
      setProductSaving(false);
    }
  };

  const syncProductsNow = async () => {
    setSyncingProducts(true);
    setProductMessage(null);
    try {
      const res = await fetch("/api/admin/products/sync", { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        setProductMessage({ type: "error", text: json.error || "同步失败" });
        return;
      }
      setProductMessage({ type: "success", text: "默认产品已补齐" });
      await refreshProducts();
    } catch {
      setProductMessage({ type: "error", text: "同步失败" });
    } finally {
      setSyncingProducts(false);
    }
  };

  if (!authChecked || (authenticated && loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-tech-black">
        <p className="text-tech-muted-light">加载中...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-tech-black py-12">
        <div className="w-full max-w-sm bg-tech-card rounded-2xl border border-tech-border p-8">
          <h1 className="text-xl font-bold text-white mb-2">后台登录</h1>
          <p className="text-tech-muted-light text-sm mb-6">请使用管理员账号登录</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-tech-muted-light mb-1">账号</label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white placeholder-tech-muted"
                placeholder="admin"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-tech-muted-light mb-1">密码</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                required
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-400">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg btn-primary"
            >
              登录
            </button>
          </form>
        </div>
      </div>
    );
  }

  const footerData = data ?? EMPTY_FOOTER_DATA;

  return (
    <div className="min-h-screen bg-tech-black py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-tech-card rounded-2xl border border-tech-border p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">
                后台管理 - 底部文字内容
              </h1>
              <p className="text-tech-muted-light">编辑网站底部显示的文字内容</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm text-tech-muted-light hover:text-accent"
            >
              退出登录
            </button>
          </div>

          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === "success"
                  ? "bg-accent-dim border border-accent/30 text-accent"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* 关于我们 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-accent mb-4">
              关于我们
            </h2>
            <div className="space-y-3">
              {footerData.aboutUs.links.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("aboutUs", i, "label", e.target.value)
                    }
                    placeholder="链接文字"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("aboutUs", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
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
                className="text-accent hover:text-accent-hover text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 重点软件 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-accent mb-4">
              重点软件
            </h2>
            <div className="space-y-3">
              {footerData.products.links.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("products", i, "label", e.target.value)
                    }
                    placeholder="软件名称"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("products", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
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
                className="text-accent hover:text-accent-hover text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 联系我们 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-accent mb-4">
              联系我们
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  在线客服
                </label>
                <input
                  type="text"
                  value={footerData.contact.customerService}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return {
                        ...base,
                        contact: {
                          ...base.contact,
                          customerService: e.target.value,
                        },
                      };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  微信
                </label>
                <input
                  type="text"
                  value={footerData.contact.wechat}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return {
                        ...base,
                        contact: {
                          ...base.contact,
                          wechat: e.target.value,
                        },
                      };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  QQ号
                </label>
                <input
                  type="text"
                  value={footerData.contact.qq}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return {
                        ...base,
                        contact: {
                          ...base.contact,
                          qq: e.target.value,
                        },
                      };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  商务合作
                </label>
                <input
                  type="text"
                  value={footerData.contact.businessCooperation}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return {
                        ...base,
                        contact: {
                          ...base.contact,
                          businessCooperation: e.target.value,
                        },
                      };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  用户交流群
                </label>
                <input
                  type="text"
                  value={footerData.contact.userGroup}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return {
                        ...base,
                        contact: {
                          ...base.contact,
                          userGroup: e.target.value,
                        },
                      };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
            </div>
          </section>

          {/* 版权与备案 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-accent mb-4">
              版权与备案
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  版权信息
                </label>
                <input
                  type="text"
                  value={footerData.copyright}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return { ...base, copyright: e.target.value };
                    })
                  }
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-tech-muted-light mb-1">
                  ICP备案号（可选）
                </label>
                <input
                  type="text"
                  value={footerData.icp}
                  onChange={(e) =>
                    setData((prev) => {
                      const base = prev ?? footerData;
                      return { ...base, icp: e.target.value };
                    })
                  }
                  placeholder="如：京ICP备xxx号"
                  className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                />
              </div>
            </div>
          </section>

          {/* 法律链接 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-accent mb-4">
              法律链接
            </h2>
            <div className="space-y-3">
              {footerData.legalLinks.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) =>
                      updateLink("legalLinks", i, "label", e.target.value)
                    }
                    placeholder="链接文字"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                  />
                  <input
                    type="text"
                    value={link.href}
                    onChange={(e) =>
                      updateLink("legalLinks", i, "href", e.target.value)
                    }
                    placeholder="链接地址"
                    className="flex-1 px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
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
                className="text-accent hover:text-accent-hover text-sm"
              >
                + 添加链接
              </button>
            </div>
          </section>

          {/* 保存按钮 */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <a
              href="/"
              className="px-6 py-2.5 rounded-lg border border-tech-border text-tech-muted-light hover:bg-tech-card"
            >
              返回首页
            </a>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 rounded-lg btn-primary disabled:opacity-50"
            >
              {saving ? "保存中..." : "保存"}
            </button>
          </div>
        </div>

        <div className="bg-tech-card rounded-2xl border border-tech-border p-8 mt-8">
          <h2 className="text-2xl font-bold text-white mb-2">后台管理 - 产品管理</h2>
          <p className="text-tech-muted-light mb-6">
            统一产品库：「产品大全」展示<strong className="text-gray-200">全部</strong>产品；首页「精选推荐」
            <strong className="text-gray-200">仅展示</strong>勾选了「设为首页精选」的产品，新加产品若未勾选则不会出现在首页。
          </p>

          <div className="mb-6">
            <button
              type="button"
              onClick={syncProductsNow}
              disabled={syncingProducts}
              className="px-4 py-2 rounded-lg btn-outline disabled:opacity-50"
            >
              {syncingProducts ? "同步中..." : "补齐默认产品"}
            </button>
          </div>

          {productMessage && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                productMessage.type === "success"
                  ? "bg-accent-dim border border-accent/30 text-accent"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              {productMessage.text}
            </div>
          )}

          <form onSubmit={handleCreateProduct} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={productForm.name}
                onChange={(e) => handleProductInput("name", e.target.value)}
                placeholder="产品名称（必填）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
                required
              />
              <input
                type="text"
                value={productForm.id}
                onChange={(e) => handleProductInput("id", e.target.value)}
                placeholder="产品ID（可选，不填自动生成）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
            </div>
            <textarea
              value={productForm.description}
              onChange={(e) => handleProductInput("description", e.target.value)}
              placeholder="产品简介（必填）"
              className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white min-h-[90px]"
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select
                value={productForm.category}
                onChange={(e) => applyParentCategory(e.target.value)}
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              >
                <option value="">请选择产品分类</option>
                {categoryOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={productForm.tags}
                onChange={(e) => handleProductInput("tags", e.target.value)}
                placeholder="标签（逗号分隔）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
              <input
                type="text"
                value={productForm.subCategory}
                onChange={(e) => handleProductInput("subCategory", e.target.value)}
                placeholder="子分类（展示用，例如 AI写作工具，可选）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
            </div>

            <div className="border border-tech-border rounded-lg p-3">
              <p className="text-sm text-tech-muted-light mb-2">平台支持（固定可选）</p>
              <div className="flex flex-wrap gap-3">
                {platformOptions.map((platform) => (
                  <label key={platform} className="flex items-center gap-2 text-tech-muted-light text-sm">
                    <input
                      type="checkbox"
                      checked={productForm.platforms.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                    />
                    {platform}
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={productForm.link}
                onChange={(e) => handleProductInput("link", e.target.value)}
                placeholder="产品链接"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
              <input
                type="text"
                value={productForm.actionText}
                onChange={(e) => handleProductInput("actionText", e.target.value)}
                placeholder="按钮文案（可选）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                value={productForm.releaseDate}
                onChange={(e) => handleProductInput("releaseDate", e.target.value)}
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
              <input
                type="text"
                value={productForm.logo}
                onChange={(e) => handleProductInput("logo", e.target.value)}
                placeholder="Logo路径（可选）"
                className="w-full px-3 py-2 border border-tech-border rounded-lg bg-tech-black text-white"
              />
            </div>
            <label className="flex items-center gap-2 text-tech-muted-light">
              <input
                type="checkbox"
                checked={productForm.featured}
                onChange={(e) => handleProductInput("featured", e.target.checked)}
              />
              设为首页精选
            </label>
            <div className="flex justify-end">
              {editingProductId && (
                <button
                  type="button"
                  onClick={resetProductForm}
                  className="px-6 py-2.5 rounded-lg border border-tech-border text-tech-muted-light mr-3"
                >
                  取消编辑
                </button>
              )}
              <button
                type="submit"
                disabled={productSaving}
                className="px-6 py-2.5 rounded-lg btn-primary disabled:opacity-50"
              >
                {productSaving ? "提交中..." : editingProductId ? "保存修改" : "新增产品"}
              </button>
            </div>
          </form>

          <div className="mt-8 border-t border-tech-border pt-6">
            <h3 className="text-lg font-semibold text-white mb-3">现有产品（{products.length}）</h3>
            <div className="space-y-2">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="px-3 py-2 rounded-lg bg-tech-black border border-tech-border text-sm text-tech-muted-light flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-white font-medium">{item.name}</span>
                    <span className="mx-2">·</span>
                    <span>{item.id}</span>
                    {item.featured && (
                      <span className="ml-2 text-accent">[首页精选]</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startEditProduct(item)}
                      className="text-accent hover:text-accent-hover"
                    >
                      编辑
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      删除
                    </button>
                  </div>
                </div>
              ))}
              {products.length === 0 && (
                <p className="text-tech-muted-light text-sm">暂无产品</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
