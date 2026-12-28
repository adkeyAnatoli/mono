import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found container">
      <h2 className="not-found-title">404</h2>
      <p className="not-found-content">
        The page you were looking for does not exist.
      </p>
      <Link href="/">
        <button className="button-primary">Home Page</button>
      </Link>
    </main>
  );
}
