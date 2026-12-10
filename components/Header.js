'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BellIcon, UserIcon, BagIcon } from './Icons';
import { useStore } from './StoreProvider';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/saved', label: 'Saved' },
  { href: '/bag', label: 'Bag' },
  { href: '/profile', label: 'Profile' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const { bagCount } = useStore();

  return (
    <header className="siteHeader">
      <div className="headerInner">
        <Link href="/" className="wordmark" aria-label="STRIDE home">
          STRIDE
        </Link>

        <nav className="headerNav" aria-label="Main">
          {links.map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`headerNavLink${active ? ' isActive' : ''}`}>
                {l.label}
                {l.href === '/bag' && bagCount > 0 ? <span className="navCount">{bagCount}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="headerActions">
          <button type="button" className="iconBtn hasDot" aria-label="Notifications">
            <BellIcon size={22} />
            <span className="dot" />
          </button>
          <Link href="/profile" className="iconBtn" aria-label="Account">
            <UserIcon size={22} />
          </Link>
          <Link href="/bag" className="iconBtn headerBag" aria-label="Bag">
            <BagIcon size={22} />
            {bagCount > 0 ? <span className="bagBadge">{bagCount}</span> : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
