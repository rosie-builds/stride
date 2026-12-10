import { products, bySlug, money } from '../../../lib/products';
import ProductView from './ProductView';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return { title: 'Not found — STRIDE' };
  return {
    title: `${p.name} — ${money(p.price)} | STRIDE`,
    description: p.blurb,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = bySlug(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== slug && p.tags.some((t) => product.tags.includes(t))).slice(0, 6);
  return <ProductView product={product} related={related} />;
}
