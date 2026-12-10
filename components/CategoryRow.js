'use client';

import Link from 'next/link';
import { categories } from '../lib/products';
import { categoryIcons } from './Icons';

export default function CategoryRow({ active }) {
  return (
    <div className="catRow" role="list">
      {categories.map((c) => {
        const Icon = categoryIcons[c.icon];
        const isActive = active === c.id;
        return (
          <Link
            key={c.id}
            href={`/shop?c=${c.id}`}
            role="listitem"
            className={`catTile${isActive ? ' isActive' : ''}`}
          >
            <Icon size={26} />
            <span>{c.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
