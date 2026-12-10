import localFont from 'next/font/local';
import './globals.css';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { StoreProvider } from '../components/StoreProvider';

const inter = localFont({
  src: './fonts/Inter-latin.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

export const metadata = {
  title: 'STRIDE — Good sneakers. A brighter you.',
  description:
    'STRIDE demo sneaker store: new drops, running shoes, gym gear, hoodies and socks. A design build, all products and brands are fictional.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#08090D',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
