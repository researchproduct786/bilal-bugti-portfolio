import type { ReactNode } from 'react';
import { href, type LocaleCode } from '@/i18n/config';
import type { LocaleBundle } from '@/i18n/dictionaries';
import { site } from '@/data/site';
import { LocaleProvider } from '@/i18n/client';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { Interactions } from './Interactions';
import { DepthMotion } from './DepthMotion';
import { MobileBar } from './MobileBar';
import { WhatsAppButton } from './WhatsAppButton';

/**
 * The chrome every page shares. Locale-aware navigation labels are assembled on the server
 * and handed to the client components as plain data.
 */
export function Shell({
  b, children, minimalFooter = false,
}: {
  b: LocaleBundle;
  children: ReactNode;
  /** The homepage's footnotes are a single line; inner pages keep the full sitemap. */
  minimalFooter?: boolean;
}) {
  const { locale, t, c } = b;
  const L = (p: string) => href(locale, p as string);

  const labels = {
    t: {
      menu: t.ui.menu,
      close: t.ui.close,
      language: t.ui.language,
      changeLanguage: t.ui.changeLanguage,
      start: t.ui.start,
      siteIndex: t.ui.siteIndex,
      primaryNav: t.ui.primaryNav,
    },
    nav: t.nav,
    /* The six destinations the wayfinding promises. Home is the brand mark, so the
       bar carries the five sections; on the homepage each one jumps to its chapter. */
    primary: [
      { href: '/services', label: t.nav.services, chapter: 'services' },
      { href: '/lab', label: 'AI Studio', chapter: 'agents' },
      { href: '/work', label: t.nav.work, chapter: 'work' },
      { href: '/process', label: t.nav.process, chapter: 'process' },
      { href: '/about', label: t.nav.about, chapter: 'about' },
      { href: '/contact', label: t.nav.contact },
    ],
    index: [
      { href: '/work', label: t.nav.work, note: 'Selected builds and interactive demos' },
      { href: '/services', label: t.nav.services, note: 'Web, apps and connected systems' },
      { href: '/lab', label: 'AI Studio', note: 'A coordinated team of specialist agents' },
      { href: '/process', label: t.nav.process, note: 'Seven clear project steps' },
      { href: '/about', label: t.nav.about, note: 'About Bilal' },
      { href: '/contact', label: t.nav.contact, note: 'Start a conversation' },
    ],
  };

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: `${site.url}/${locale}`,
    jobTitle: t.meta.role,
    description: t.meta.description,
    knowsAbout: ['E-commerce', 'Shopify', 'Mobile app development', 'Web development', 'Business automation', 'Digital marketing'],
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.url) } : {}),
  };

  return (
    <LocaleProvider value={locale as LocaleCode}>
      <a className="skip-link" href="#main">{t.ui.skip}</a>
      <Nav labels={labels} name={site.name} />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
      <Footer b={b} name={site.name} minimal={minimalFooter} />
      <MobileBar label={t.contact.kicker} closeLabel={t.ui.close} />
      <WhatsAppButton />
      <Interactions />
      <DepthMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <span className="sr-only">{L('/')}</span>
    </LocaleProvider>
  );
}
