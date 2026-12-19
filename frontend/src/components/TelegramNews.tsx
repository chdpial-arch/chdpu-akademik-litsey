import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

/**
 * Yangiliklar shu ro'yxatga qo'lda kiritiladi.
 * Rasm fayllarini frontend/public/news/ papkasiga yuklang.
 * image qiymatida: /news/rasm-nomi.jpg ko'rsatiladi.
 */
type Post = {
  id: string;
  title: string;
  text: string;
  date: string; // YYYY-MM-DD
  image: string;
};

const posts: Post[] = [
  // Namuna:
  // {
  //   id: 'akkreditatsiya-2026',
  //   title: 'Tashqi akkreditatsiya jarayonlari',
  //   text: 'Litsey hayotidagi muhim yangilik haqida batafsil ma’lumot.',
  //   date: '2026-12-19',
  //   image: '/news/akkreditatsiya.jpg',
  // },
];

const labels = {
  uz: {
    heading: 'So‘nggi yangiliklar',
    lead: 'Litsey hayotidagi rasmiy yangiliklar va xabarlar.',
    all: 'Barcha yangiliklar',
    more: 'Batafsil',
    empty: 'Hozircha yangiliklar joylashtirilmagan. Yangi xabarlar tez orada e’lon qilinadi.',
  },
  ru: {
    heading: 'Последние новости',
    lead: 'Официальные новости и события из жизни лицея.',
    all: 'Все новости',
    more: 'Подробнее',
    empty: 'Пока новости не опубликованы. Новые сообщения появятся здесь позже.',
  },
  en: {
    heading: 'Latest news',
    lead: 'Official news and updates from the lyceum.',
    all: 'All news',
    more: 'Read more',
    empty: 'No news has been published yet. New updates will appear here soon.',
  },
};

export function TelegramNews({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = labels[locale];
  const shown = compact ? posts.slice(0, 4) : posts;

  return (
    <section className="section home-news">
      <div className="container">
        <div className="sectionhead">
          <div>
            <h2>{t.heading}</h2>
            <p className="sub">{t.lead}</p>
          </div>
          <Link className="news-all-link" href={`/${locale}/news`}>{t.all} →</Link>
        </div>

        {shown.length === 0 ? (
          <div className="card">
            <p>{t.empty}</p>
          </div>
        ) : (
          <div className="telegram-news-grid">
            {shown.map((post) => (
              <article className="telegram-post-card" key={post.id}>
                <div className="telegram-post-image-link">
                  <img className="telegram-post-image" src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="telegram-post-content">
                  <p className="telegram-post-date">
                    {new Date(post.date + 'T00:00:00').toLocaleDateString(
                      locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-GB',
                      { day: '2-digit', month: '2-digit', year: 'numeric' },
                    )}
                  </p>
                  <h3>{post.title}</h3>
                  <p className="telegram-post-excerpt">{post.text}</p>
                  <details className="telegram-post-details">
                    <summary>{t.more}</summary>
                    <div className="telegram-post-full">
                      <img className="telegram-post-detail-image" src={post.image} alt={post.title} />
                      <p>{post.text}</p>
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
