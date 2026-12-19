import Link from 'next/link';
import { messages, type Locale } from '@/lib/i18n';

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = messages[locale];
  return (
    <>
      <div className="topbar">
        <div className="container toprow">
          <span>{t.address}</span>
          <span className="top-contact">
            <a href="tel:+998559030125">{t.phone}</a>
            <span className="lang"><Link href="/uz">UZ</Link><Link href="/ru">RU</Link><Link href="/en">EN</Link></span>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container headrow">
          <Link href={`/${locale}`} className="brand" aria-label="CHDPU Akademik litseyi bosh sahifa">
            <img className="brand-logo" src="/chdpu-logo.svg" alt="CHDPU Akademik litseyi logotipi" />
            <span className="brand-copy">
              <strong>CHIRCHIQ DAVLAT PEDAGOGIKA UNIVERSITETI AKADEMIK LITSEYI</strong>
              <small>OFFICIAL WEBSITE &amp; QUALITY PORTAL</small>
            </span>
          </Link>
          <nav className="nav" aria-label="Asosiy menyu">
            <Link href={`/${locale}`}>{t.home}</Link>
            <Link href={`/${locale}/about`}>{t.about}</Link>
            <Link href={`/${locale}/news`}>{t.news}</Link>
            <Link href={`/${locale}/departments`}>{t.departments}</Link>
            <Link href={`/${locale}/library`}>{t.library}</Link>
            <Link href={`/${locale}/admission`}>{locale==='uz'?'Qabul':locale==='ru'?'Приём':'Admissions'}</Link>
            <Link href={`/${locale}/documents`}>{locale==='uz'?'Hujjatlar':locale==='ru'?'Документы':'Documents'}</Link>
            <Link href={`/${locale}/quality`}>{t.quality}</Link>
            <Link href={`/${locale}/contact`}>{t.contact}</Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="container footergrid">
          <div><h3>CHDPU AKADEMIK LITSEYI</h3><p>{t.intro}</p></div>
          <div><h3>{t.contact}</h3><p>{t.address}<br />{t.phone}</p></div>
          <div><h3>Telegram</h3><p><a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial</a><br /><a href="https://chdpial.uz">chdpial.uz</a></p></div>
        </div>
      </footer>
    </>
  );
}
