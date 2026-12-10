'use client';

import Link from 'next/link';
import { useState } from 'react';
import Footer from '../../components/Footer';
import { BagIcon, CheckIcon, CloseIcon, LockIcon, MinusIcon, PlusIcon } from '../../components/Icons';
import { useStore } from '../../components/StoreProvider';
import { bySlug, money } from '../../lib/products';
import { asset } from '../../lib/base';

export default function BagPage() {
  const { bag, ready, setQty, removeFromBag, clearBag, bagCount } = useStore();
  const [placed, setPlaced] = useState(null);

  const lines = bag.map((l) => ({ ...l, product: bySlug(l.slug) })).filter((l) => l.product);
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);

  function placeOrder() {
    const id = `ST-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setPlaced(id);
    clearBag();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (placed) {
    return (
      <div className="page">
        <div className="orderDone">
          <span className="doneIcon">
            <CheckIcon size={26} />
          </span>
          <h1>Demo order {placed}</h1>
          <p>
            This is a demonstration store, so nothing was charged and nothing ships. In a real store this
            screen would carry the order number and a tracking link.
          </p>
          <div className="doneActions">
            <Link href="/shop" className="btnLime">
              Keep shopping
            </Link>
            <Link href="/" className="btnGhost">
              Back home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="shopHead">
        <h1 className="pageTitle">Bag</h1>
        <p className="pageSub">
          {bagCount ? `${bagCount} ${bagCount === 1 ? 'item' : 'items'} in your bag.` : 'Nothing in the bag yet.'}
        </p>
      </div>

      {ready && lines.length === 0 ? (
        <div className="emptyState">
          <BagIcon size={24} />
          <h2>Your bag is empty</h2>
          <p>Pick a pair from the shop and it will show up here.</p>
          <Link href="/shop" className="btnLime">
            Shop sneakers
          </Link>
        </div>
      ) : (
        <div className="bagLayout">
          <div className="bagLines">
            {lines.map((l) => (
              <div className="bagLine" key={`${l.slug}-${l.size}`}>
                <Link href={`/product/${l.slug}`} className="bagThumb">
                  <img src={asset(l.product.image)} alt={l.product.name} />
                </Link>
                <div className="bagInfo">
                  <p className="bagName">{l.product.name}</p>
                  <p className="bagMeta">
                    {l.product.colorway} · Size {l.size}
                  </p>
                  <div className="bagRow">
                    <div className="qty">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${l.product.name}`}
                        onClick={() => setQty(l.slug, l.size, l.qty - 1)}
                      >
                        <MinusIcon size={14} />
                      </button>
                      <span aria-live="polite">{l.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${l.product.name}`}
                        onClick={() => setQty(l.slug, l.size, l.qty + 1)}
                      >
                        <PlusIcon size={14} />
                      </button>
                    </div>
                    <p className="bagPrice">{money(l.product.price * l.qty)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="removeBtn"
                  aria-label={`Remove ${l.product.name}`}
                  onClick={() => removeFromBag(l.slug, l.size)}
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h2>Summary</h2>
            <div className="summaryRow">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="summaryRow">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summaryRow total">
              <span>Total</span>
              <span>{money(subtotal)}</span>
            </div>
            <button type="button" className="btnLime btnWide" onClick={placeOrder}>
              Demo checkout <LockIcon size={16} />
            </button>
            <p className="summaryNote">Demo store. No payment is taken and no order is sent.</p>
          </aside>
        </div>
      )}

      <Footer />
    </div>
  );
}
