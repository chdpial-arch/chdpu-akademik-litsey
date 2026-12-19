import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';
import Link from 'next/link';

const valid: Locale[] = ['uz', 'ru', 'en'];

const copy = {
  uz: {
    title: 'Akkreditatsiya indikatorlari',
    intro: 'Akademik litsey faoliyatini baholash, ta’lim sifati va institutsional rivojlanishni monitoring qilish indikatorlari.',
    cards: [
      ['Majburiy indikatorlar', 'Akkreditatsiya qo‘llanmasida yulduzcha (*) bilan belgilangan majburiy talablar.'],
      ['Qo‘shimcha indikatorlar', 'Ta’lim sifati va boshqaruv samaradorligini yanada rivojlantirishga xizmat qiladigan ko‘rsatkichlar.'],
      ['Dalil hujjatlari', 'Har bir indikator bo‘yicha tasdiqlovchi hujjatlar, bayonnomalar, hisobotlar va boshqa dalillar.'],
    ],
    note: 'Indikatorlarning rasmiy matni, bajarilish holati va dalil hujjatlari mas’ul xodimlar tomonidan tekshirilganidan keyin joylashtiriladi.',
    back: 'Sifat portaliga qaytish',
  },
  ru: {
    title: 'Индикаторы аккредитации',
    intro: 'Индикаторы оценки деятельности академического лицея, качества образования и институционального развития.',
    cards: [
      ['Обязательные индикаторы', 'Обязательные требования, отмеченные звёздочкой (*) в руководстве по аккредитации.'],
      ['Дополнительные индикаторы', 'Показатели, направленные на дальнейшее развитие качества образования и эффективности управления.'],
      ['Подтверждающие документы', 'Документы, протоколы, отчёты и другие доказательства по каждому индикатору.'],
    ],
    note: 'Официальные формулировки, статус выполнения и подтверждающие документы будут опубликованы после проверки ответственными сотрудниками.',
    back: 'Вернуться на портал качества',
  },
  en: {
    title: 'Accreditation indicators',
    intro: 'Indicators for evaluating the academic lyceum, education quality and institutional development.',
    cards: [
      ['Mandatory indicators', 'Mandatory requirements marked with an asterisk (*) in the accreditation guidance.'],
      ['Additional indicators', 'Measures supporting continuous improvement in education quality and management effectiveness.'],
      ['Evidence documents', 'Supporting documents, minutes, reports and other evidence for each indicator.'],
    ],
    note: 'Official wording, completion status and evidence documents will be published after verification by responsible staff.',
    back: 'Back to quality portal',
  },
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = valid.includes(raw as Locale) ? (raw as Locale) : 'uz';
  const t = copy[locale];

  return (
    <SiteShell locale={locale}>
      <main>
        <section className="pagehero">
          <div className="container">
            <p className="eyebrow">CHDPU · {locale.toUpperCase()}</p>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="grid">
              {t.cards.map(([title, body], index) => (
                <article className="card" key={title}>
                  <div className="iconbox">{String(index + 1).padStart(2, '0')}</div>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <div className="card" style={{ marginTop: 22 }}>
              <p>{t.note}</p>
            </div>
            <div className="actions" style={{ marginTop: 20 }}>
              <Link className="btn" href={`/${locale}/quality`}>{t.back}</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
