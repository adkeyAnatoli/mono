import Link from 'next/link';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';

export default function NotFound() {
  return (
    <>
      <Header isHomePage={false} />
      <main className="not-found container">
        <h2 className="not-found-title">404</h2>
        <p className="not-found-content">
          La page que vous recherchez n&apos;existe pas.
        </p>
        <p className="not-found-content">
          L&apos;adresse est peut-être incorrecte, ou la page a été déplacée.
        </p>
        <Link href="/">
          <button className="button-primary">Accueil</button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
