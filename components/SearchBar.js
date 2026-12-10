'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SearchIcon } from './Icons';

export default function SearchBar({ initial = '', onSubmitQuery }) {
  const [q, setQ] = useState(initial);
  const router = useRouter();

  useEffect(() => {
    setQ(initial);
  }, [initial]);

  return (
    <form
      className="searchBar"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSubmitQuery) {
          onSubmitQuery(q);
        } else {
          router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop');
        }
      }}
    >
      <SearchIcon size={19} />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search sneakers, clothing, brands..."
        aria-label="Search sneakers, clothing, brands"
        enterKeyHint="search"
      />
    </form>
  );
}
