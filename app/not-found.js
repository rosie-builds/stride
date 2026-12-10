import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page">
      <div className="emptyState">
        <h1>Page not found</h1>
        <p>That page is not part of the STRIDE demo.</p>
        <Link href="/" className="btnLime">
          Back home
        </Link>
      </div>
    </div>
  );
}
