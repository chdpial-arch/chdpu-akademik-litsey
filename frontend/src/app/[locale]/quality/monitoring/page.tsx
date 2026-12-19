import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';
import Link from 'next/link';

const valid: Locale[] = ['uz', 'ru', 'en'];
const copy = {
  uz: {
    title: "Ichki monitoring",
    intro: "Ta’lim sifati, o‘quv jarayoni va akkreditatsiya indikatorlari ijrosini muntazam kuzatish bo‘limi.",
    cards: [["Ta’lim sifati","Darslar, o‘zlashtirish va ta’lim natijalarini tahlil qilish."],["Indikatorlar ijrosi","Majburiy va qo‘shimcha indikatorlar bajarilishini kuzatish."],["Tahliliy xulosalar","Monitoring natijalari bo‘yicha dalillarga asoslangan xulosalar tayyorlash."]],
    note: "Bo‘limdagi ma’lumotlar mas’ul xodimlar tomonidan tasdiqlanganidan so‘ng joylashtiriladi.",
    back: "Sifat portaliga qaytish",
  },
  ru: {
    title: "Внутренний мониторинг",
    intro: "Раздел регулярного наблюдения за качеством образования, учебным процессом и выполнением индикаторов аккредитации.",
    cards: [["Качество образования","Анализ занятий, успеваемости и образовательных результатов."],["Выполнение индикаторов","Отслеживание выполнения обязательных и дополнительных индикаторов."],["Аналитические выводы","Подготовка обоснованных выводов по результатам мониторинга."]],
    note: "Материалы раздела будут размещены после проверки и утверждения ответственными сотрудниками.",
    back: "Вернуться на портал качества",
  },
  en: {
    title: "Internal monitoring",
    intro: "A section for regularly reviewing education quality, the learning process and accreditation indicator progress.",
    cards: [["Education quality","Reviewing lessons, student performance and learning outcomes."],["Indicator progress","Tracking mandatory and additional accreditation indicators."],["Analytical findings","Preparing evidence-based conclusions from monitoring results."]],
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
