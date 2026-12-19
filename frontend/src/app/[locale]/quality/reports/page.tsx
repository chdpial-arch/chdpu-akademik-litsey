import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';
import Link from 'next/link';

const valid: Locale[] = ['uz', 'ru', 'en'];
const copy = {
  uz: {
    title: "Sifat va akkreditatsiya hisobotlari",
    intro: "Litsey faoliyati, ta’lim sifati va akkreditatsiya jarayonlariga oid tasdiqlangan hisobotlar bo‘limi.",
    cards: [["Yillik hisobotlar","O‘quv yili yakunlari va faoliyat natijalari bo‘yicha hisobotlar."],["Ichki baholash","O‘zini o‘zi baholash va ichki sifat nazorati materiallari."],["Akkreditatsiya materiallari","Mezonlar, indikatorlar va ularni tasdiqlovchi hujjatlar."]],
    note: "Bo‘limdagi ma’lumotlar mas’ul xodimlar tomonidan tasdiqlanganidan so‘ng joylashtiriladi.",
    back: "Sifat portaliga qaytish",
  },
  ru: {
    title: "Отчёты по качеству и аккредитации",
    intro: "Раздел утверждённых отчётов о деятельности лицея, качестве образования и процессах аккредитации.",
    cards: [["Годовые отчёты","Отчёты по итогам учебного года и результатам деятельности."],["Внутренняя оценка","Материалы самооценки и внутреннего контроля качества."],["Материалы аккредитации","Критерии, индикаторы и подтверждающие документы."]],
    note: "Материалы раздела будут размещены после проверки и утверждения ответственными сотрудниками.",
    back: "Вернуться на портал качества",
  },
  en: {
    title: "Quality and accreditation reports",
    intro: "A section for approved reports on lyceum activities, education quality and accreditation.",
    cards: [["Annual reports","Reports on academic-year outcomes and institutional performance."],["Internal evaluation","Self-assessment and internal quality assurance materials."],["Accreditation materials","Criteria, indicators and supporting evidence."]],
    note: "Information will be published after review and approval by responsible staff.",
    back: "Back to quality portal",
  },
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = valid.includes(raw as Locale) ? (raw as Locale) : 'uz';
  const t = copy[locale];
  return (
    <SiteShell locale={locale}>
      <main>
        <section className="pagehero"><div className="container">
          <p className="eyebrow">CHDPU · {locale.toUpperCase()}</p>
          <h1>{t.title}</h1><p>{t.intro}</p>
        </div></section>
        <section className="section"><div className="container">
          <div className="grid">{t.cards.map(([title, body], index) => (
            <article className="card" key={title}>
              <div className="iconbox">{String(index + 1).padStart(2, '0')}</div>
              <h2>{title}</h2><p>{body}</p>
            </article>
          ))}</div>
          <div className="card" style={{ marginTop: 22 }}><p>{t.note}</p></div>
          <div className="actions" style={{ marginTop: 20 }}>
            <Link className="btn" href={`/${locale}/quality`}>{t.back}</Link>
          </div>
        </div></section>
      </main>
    </SiteShell>
  );
}
