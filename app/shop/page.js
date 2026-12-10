'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import Footer from '../../components/Footer';
import { categories, products } from '../../lib/products';
import { CloseIcon } from '../../components/Icons';

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
];

export default function ShopPage() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('q') || '');
    setCat(params.get('c') || 'all');
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const inCat = cat === 'all' || p.tags.includes(cat);
      const inQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q));
      return inCat && inQuery;
    });
    if (sort === 'low') list = list.slice().sort((a, b) => a.price - b.price);
    if (sort === 'high') list = list.slice().sort((a, b) => b.price - a.price);
    return list;
  }, [query, cat, sort]);

  function applyCat(next) {
    setCat(next);
    const params = new URLSearchParams(window.location.search);
    if (next === 'all') params.delete('c');
    else params.set('c', next);
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `/shop?${qs}` : '/shop');
  }

  return (
    <div className="page shopPage">
      <div className="shopHead">
        <h1 className="pageTitle">Shop</h1>
        <p className="pageSub">All shoes and clothing in the demo catalogue.</p>
      </div>

      <SearchBar
        initial={query}
        onSubmitQuery={(q) => {
          setQuery(q);
          const params = new URLSearchParams(window.location.search);
          if (q.trim()) params.set('q', q.trim());
          else params.delete('q');
          const qs = params.toString();
          window.history.replaceState(null, '', qs ? `/shop?${qs}` : '/shop');
        }}
      />

      <div className="chipRow" role="tablist" aria-label="Categories">
        <button
          type="button"
          role="tab"
          aria-selected={cat === 'all'}
          className={`chip${cat === 'all' ? ' isActive' : ''}`}
          onClick={() => applyCat('all')}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={cat === c.id}
            className={`chip${cat === c.id ? ' isActive' : ''}`}
            onClick={() => applyCat(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="shopBar">
        <p className="resultCount">
          {results.length} {results.length === 1 ? 'item' : 'items'}
          {query.trim() ? ` for “${query.trim()}”` : ''}
        </p>
        <label className="sortWrap">
          <span className="srOnly">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="sortSelect">
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <div className="emptyState">
          <CloseIcon size={22} />
          <h2>Nothing matches that</h2>
          <p>Try another word, or clear the filters to see the whole catalogue.</p>
          <button
            type="button"
            className="btnLime"
            onClick={() => {
              setQuery('');
              applyCat('all');
              window.history.replaceState(null, '', '/shop');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="productGrid">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}
