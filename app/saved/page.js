'use client';

import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import Footer from '../../components/Footer';
import { HeartIcon } from '../../components/Icons';
import { useStore } from '../../components/StoreProvider';
import { bySlug } from '../../lib/products';

export default function SavedPage() {
  const { saved, ready } = useStore();
  const items = saved.map(bySlug).filter(Boolean);

  return (
    <div className="page">
      <div className="shopHead">
        <h1 className="pageTitle">Saved</h1>
        <p className="pageSub">
          {items.length
            ? `${items.length} ${items.length === 1 ? 'item' : 'items'} kept for later.`
            : 'Your wishlist, kept on this device.'}
        </p>
      </div>

      {ready && items.length === 0 ? (
        <div className="emptyState">
          <HeartIcon size={24} />
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on any product to keep it here.</p>
          <Link href="/shop" className="btnLime">
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className="productGrid">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}
