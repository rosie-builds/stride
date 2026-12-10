'use client';

import Link from 'next/link';
import { HeartIcon } from './Icons';
import { asset } from '../lib/base';
import { money } from '../lib/products';
import { useStore } from './StoreProvider';

export default function ProductCard({ product, width }) {
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(product.slug);

  return (
    <article className="productCard" style={width ? { width } : undefined}>
      <div className="productMedia">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <img src={asset(product.image)} alt={`${product.name} in ${product.colorway}`} loading="lazy" />
        </Link>
        <button
          type="button"
          className={`heartBtn${saved ? ' isSaved' : ''}`}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={saved}
          onClick={() => toggleSaved(product.slug)}
        >
          <HeartIcon size={20} filled={saved} />
        </button>
      </div>
      <Link href={`/product/${product.slug}`} className="productInfo">
        <h3 className="productName">{product.name}</h3>
        <p className="productCat">{product.category}</p>
        <p className="productPrice">{money(product.price)}</p>
      </Link>
    </article>
  );
}
