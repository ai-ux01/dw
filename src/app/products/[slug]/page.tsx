import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageLayout } from "@/components/layout/product-page";
import { products } from "@/lib/products";
import type { ProductSlug } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products[slug as ProductSlug];
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    keywords: product.keywords,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products[slug as ProductSlug];
  if (!product) notFound();
  return <ProductPageLayout product={product} />;
}
