'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, SearchIcon, HeartIcon, BagIcon, UserIcon } from './Icons';
import { useStore } from './StoreProvider';

const items = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/shop', label: 'Shop', icon: 'search' },
  { href: '/saved', label: 'Saved', icon: 'heart' },
  { href: '/bag', label: 'Bag', icon: 'bag' },
  { href: '/profile', label: 'Profile', icon: 'profile' },
];

export default function BottomNav() {
  const pathname = usePathname() || '/';
  const { bagCount } = useStore();

  return (
    <nav className="bottomNav" aria-label="App">
      <div className="bottomNavInner">
        {items.map((it) => {
          const active = it.href === '/' ? pathname === '/' : pathname.startsWith(it.href);
          let Icon = UserIcon;
          if (it.icon === 'home') Icon = HomeIcon;
          if (it.icon === 'search') Icon = SearchIcon;
          if (it.icon === 'heart') Icon = HeartIcon;
          if (it.icon === 'bag') Icon = BagIcon;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`navItem${active ? ' isActive' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className="navIconWrap">
                <Icon size={23} filled={it.icon === 'home' && active} />
                {it.icon === 'bag' && bagCount > 0 ? <span className="navBadge">{bagCount}</span> : null}
              </span>
              <span className="navLabel">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
