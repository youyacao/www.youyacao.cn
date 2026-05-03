/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    const noStore = [{ key: "Cache-Control", value: "private, no-cache, no-store, must-revalidate" }];
    return [
      { source: "/", headers: noStore },
      { source: "/products", headers: noStore },
      { source: "/about", headers: noStore },
      { source: "/sitemap", headers: noStore },
      { source: "/admin", headers: noStore },
    ];
  },
};

module.exports = nextConfig;
