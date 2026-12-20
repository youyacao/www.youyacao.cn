import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductLandingPage from "@/components/ProductLandingPage";
import { getProductLanding } from "@/lib/product-landings";

const data = getProductLanding("softbid");

export const metadata: Metadata = {
  title: data?.title ?? "软标网 SoftBid - 优雅草软件大全",
  description: data?.description,
};

export default function Page() {
  if (!data) notFound();
  return <ProductLandingPage data={data} />;
}
