'use client';

import Link from 'next/link';
import Footer from '../../components/Footer';
import { BagIcon, ChevronRight, HeartIcon, ReturnIcon, TruckIcon, UserIcon } from '../../components/Icons';
import { useStore } from '../../components/StoreProvider';

const rows = [
  { label: 'Orders', note: 'Demo orders only', icon: TruckIcon, href: '/bag' },
  { label: 'Saved items', note: 'Your wishlist', icon: HeartIcon, href: '/saved' },
  { label: 'Bag', note: 'Ready to check out', icon: BagIcon, href: '/bag' },
  { label: 'Returns', note: '30 days, demo policy', icon: ReturnIcon, href: '/shop' },
];

export default function ProfilePage() {
  const { saved, bagCount } = useStore();

  return (
    <div className="page">
      <div className="profileCard">
        <span className="avatar">
          <UserIcon size={30} />
        </span>
        <div>
          <h1 className="profileName">Alex</h1>
          <p className="pageSub">Demo account · alex@stride.demo</p>
        </div>
      </div>

      <div className="statRow">
        <div className="stat">
          <strong>{bagCount}</strong>
          <span>In bag</span>
        </div>
        <div className="stat">
          <strong>{saved.length}</strong>
          <span>Saved</span>
        </div>
        <div className="stat">
          <strong>3</strong>
          <span>Demo orders</span>
        </div>
      </div>

      <div className="listCard">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <Link key={r.label} href={r.href} className="listRow">
              <span className="listIcon">
                <Icon size={19} />
              </span>
              <span className="listText">
                <strong>{r.label}</strong>
                <em>{r.note}</em>
              </span>
              <ChevronRight size={16} />
            </Link>
          );
        })}
      </div>

      <p className="profileNote">
        This profile is demo data created for the STRIDE design build. There is no real account, no stored
        payment method and no real order history.
      </p>

      <Footer />
    </div>
  );
}
