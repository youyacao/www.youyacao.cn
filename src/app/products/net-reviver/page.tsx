import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductLandingPage from "@/components/ProductLandingPage";
import { getProductLanding } from "@/lib/product-landings";

const data = getProductLanding("net-reviver");

export const metadata: Metadata = {
  title: data?.title ?? "优雅草断网急救箱 - 优雅草软件大全",
  description: data?.description,
};

export default function Page() {
  if (!data) notFound();
  return <ProductLandingPage data={data} />;
}
