import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductLandingPage from "@/components/ProductLandingPage";
import { getProductLanding } from "@/lib/product-landings";

const data = getProductLanding("meigong");

export const metadata: Metadata = {
  title: data?.title ?? "优雅草AI美工平台 - 优雅草软件大全",
  description: data?.description,
};

export default function Page() {
  if (!data) notFound();
  return <ProductLandingPage data={data} />;
}
