import HomePage from '../components/homePage/HomePage';
import { setRequestLocale } from 'next-intl/server';

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomePage isHomePage={true} />;
}
