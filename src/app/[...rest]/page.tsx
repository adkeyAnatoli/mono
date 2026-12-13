import Link from 'next/link';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function CatchAllPage() {
  return (
    <>
      <Header isHomePage={false} />
      <main className="not-found container">
        <h2 className="not-found-title">404</h2>
        <p className="not-found-content">
          The page you were looking for does not exist.
        </p>
        <p className="not-found-content">
          You may have mistyped the address or the page may have moved.
        </p>
        <Link href="/">
          <button className="button-primary">Home Page</button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
