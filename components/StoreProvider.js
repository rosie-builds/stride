'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const BAG_KEY = 'stride.bag.v1';
const SAVED_KEY = 'stride.saved.v1';

export function StoreProvider({ children }) {
  const [bag, setBag] = useState([]);
  const [saved, setSaved] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const b = JSON.parse(window.localStorage.getItem(BAG_KEY) || '[]');
      const s = JSON.parse(window.localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(b)) setBag(b);
      if (Array.isArray(s)) setSaved(s);
    } catch (e) {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch (e) {}
  }, [bag, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch (e) {}
  }, [saved, ready]);

  const value = useMemo(
    () => ({
      bag,
      saved,
      ready,
      bagCount: bag.reduce((n, i) => n + i.qty, 0),
      addToBag(slug, size, qty = 1) {
        setBag((prev) => {
          const i = prev.findIndex((x) => x.slug === slug && x.size === size);
          if (i > -1) {
            const next = prev.slice();
            next[i] = { ...next[i], qty: next[i].qty + qty };
            return next;
          }
          return [...prev, { slug, size, qty }];
        });
      },
      setQty(slug, size, qty) {
        setBag((prev) =>
          prev
            .map((x) => (x.slug === slug && x.size === size ? { ...x, qty: Math.max(1, qty) } : x))
            .filter((x) => x.qty > 0)
        );
      },
      removeFromBag(slug, size) {
        setBag((prev) => prev.filter((x) => !(x.slug === slug && x.size === size)));
      },
      clearBag() {
        setBag([]);
      },
      toggleSaved(slug) {
        setSaved((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
      },
      isSaved(slug) {
        return saved.includes(slug);
      },
    }),
    [bag, saved, ready]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
