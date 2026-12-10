'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useStore } from '../../../components/StoreProvider';
import ProductCard from '../../../components/ProductCard';
import Footer from '../../../components/Footer';
import { ArrowRight, CheckIcon, ChevronRight, HeartIcon, ReturnIcon, TruckIcon } from '../../../components/Icons';
import { asset } from '../../../lib/base';
import { money } from '../../../lib/products';

export default function ProductView({ product, related }) {
  const { addToBag, isSaved, toggleSaved } = useStore();
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const saved = isSaved(product.slug);

  function add() {
    if (!size) return;
    addToBag(product.slug, size, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2600);
  }

  return (
    <div className="page productPage">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <ChevronRight size={13} />
        <span>{product.name}</span>
      </nav>

      <div className="productLayout">
        <div className="productHero">
          <img src={asset(product.image)} alt={`${product.name} in ${product.colorway}`} />
          {product.badge ? <span className="pillBadge">{product.badge}</span> : null}
          <button
            type="button"
            className={`heartBtn productHeart${saved ? ' isSaved' : ''}`}
            aria-label={saved ? 'Remove from saved' : 'Save this item'}
            aria-pressed={saved}
            onClick={() => toggleSaved(product.slug)}
          >
            <HeartIcon size={22} filled={saved} />
          </button>
        </div>

        <div className="productPanel">
          <p className="productKicker">{product.category}</p>
          <h1 className="productTitle">{product.name}</h1>
          <p className="productPriceLg">{money(product.price)}</p>
          <p className="productBlurb">{product.blurb}</p>

          <div className="optionBlock">
            <p className="optionLabel">Colourway: <span>{product.colorway}</span></p>
            <div className="swatches">
              {product.colors.map((c) => (
                <span key={c} className="swatch" style={{ background: c }} aria-hidden="true" />
              ))}
            </div>
          </div>

          <div className="optionBlock">
            <p className="optionLabel">
              {product.sizesLabel || 'Select size (US)'}
              {!size ? <span className="optionHint"> — pick one</span> : null}
            </p>
            <div className="sizeGrid">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`sizeBtn${size === s ? ' isActive' : ''}`}
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="productActions">
            <button type="button" className="btnLime btnWide" onClick={add} disabled={!size}>
              {added ? (
                <>
                  Added to bag <CheckIcon size={16} />
                </>
              ) : (
                <>
                  Add to bag <ArrowRight size={17} />
                </>
              )}
            </button>
            <Link href="/bag" className="btnGhost">
              View bag
            </Link>
          </div>

          <ul className="perks">
            <li>
              <TruckIcon size={18} /> Free demo shipping
            </li>
            <li>
              <ReturnIcon size={18} /> 30-day returns
            </li>
          </ul>

          <div className="specBlock">
            <h2>Details</h2>
            <ul>
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="section">
          <div className="sectionHead">
            <h2>You may also like</h2>
            <Link href="/shop" className="seeAll">
              See all <ChevronRight size={15} />
            </Link>
          </div>
          <div className="cardScroller">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      <Footer />
    </div>
  );
}
