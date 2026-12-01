import { notFound } from "next/navigation";
import { products } from "../../catalog";
import { ProductDetail } from "../../components/product-detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.variants[0].image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const origin = process.env.SOLEVA_SITE_URL || "http://localhost:3000";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.variants.map(variant => new URL(variant.image, origin).href),
    description: product.description,
    material: product.material,
    brand: { "@type": "Brand", name: "SOLEVA" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "NGN",
      availability: `https://schema.org/${product.available ? "InStock" : "OutOfStock"}`,
    },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
    <ProductDetail product={product} />
  </>;
}
