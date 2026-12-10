import Link from 'next/link';
import SearchBar from '../components/SearchBar';
import HeroCarousel from '../components/HeroCarousel';
import CategoryRow from '../components/CategoryRow';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { ChevronRight } from '../components/Icons';
import { products } from '../lib/products';

export const metadata = {
  title: 'STRIDE — Good sneakers. A brighter you.',
  description: 'STRIDE demo sneaker store: new drops, running shoes, gym gear, hoodies and socks.',
};

export default function HomePage() {
  const trending = products.slice(0, 8);

  return (
    <div className="page homePage">
      <section className="greeting">
        <h1>Hey Alex</h1>
        <p className="greetingSub">Good sneakers. A brighter you.</p>
      </section>

      <SearchBar />

      <HeroCarousel />

      <CategoryRow active="sneakers" />

      <section className="section">
        <div className="sectionHead">
          <h2>Trending now</h2>
          <Link href="/shop" className="seeAll">
            See all <ChevronRight size={15} />
          </Link>
        </div>
        <div className="cardScroller">
          {trending.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
