import { notFound } from 'next/navigation';
import { localeCodes, href, type LocaleCode } from '@/i18n/config';
import { getBundle } from '@/i18n/dictionaries';
import { Shell } from '@/components/site/Shell';
import { EditorialHome } from '@/components/home/EditorialHome';

export function generateStaticParams() {
  return localeCodes.map((locale) => ({ locale }));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(localeCodes as readonly string[]).includes(locale)) notFound();
  const b = getBundle(locale as LocaleCode);
  const L = (path: string) => href(locale as LocaleCode, path);

  return (
    <Shell b={b} minimalFooter>
      <EditorialHome t={b.t} c={b.c} L={L} />
    </Shell>
  );
}
