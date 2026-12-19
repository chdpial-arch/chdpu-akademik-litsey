
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';
import { messages, type Locale } from '@/lib/i18n';

const valid = ['uz', 'ru', 'en'];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (valid.includes(raw) ? raw : 'uz') as Locale;
  const t = messages[locale];

  const content = {
    uz: {
      badge: 'CHIRCHIQ DAVLAT PEDAGOGIKA UNIVERSITETI',
      title: 'AKADEMIK LITSEY',
      intro:
        'Zamonaviy bilim, yuksak ma’naviyat va raqobatbardosh kelajak sari!',
      about: 'Litsey haqida',
      quality: 'Sifat portali',
      aboutTitle: 'Biz haqimizda',
      aboutText:
        'Chirchiq davlat pedagogika universiteti akademik litseyi — yoshlarning intellektual salohiyatini rivojlantirish, chuqur bilim va mustaqil fikrlash ko‘nikmalarini shakllantirishga yo‘naltirilgan ta’lim muassasasi.',
      numbers: 'Litsey imkoniyatlari',
      directions: 'Ta’lim va faoliyat yo‘nalishlari',
      directionText: 'O‘quv jarayoni va ta’lim muhitiga oid ma’lumotlar bilan tanishing.',
      news: 'So‘nggi yangiliklar',
      newsText: 'Litsey hayotidagi yangiliklar, tadbirlar va e’lonlar.',
      allNews: 'Barcha yangiliklar',
      accreditation: 'Ta’lim sifatini ta’minlash',
      accreditationText:
        'Ichki va tashqi baholash, akkreditatsiya mezonlari, indikatorlar hamda dalil hujjatlari bilan tanishing.',
      indicators: 'Mezon va indikatorlar',
      documents: 'Hujjatlar',
      monitoring: 'Sifat monitoringi',
      contact: 'Biz bilan bog‘laning',
      contactText: 'Manzil, telefon va boshqa aloqa ma’lumotlari.',
      address: 'Toshkent viloyati, Chirchiq shahri, Sh. Rashidov ko‘chasi, 24-uy',
      phone: '+998 55 903 01 25',
      computer: 'Kompyuter xonalari',
      computers: '26 ta kompyuter',
      boards: '5 ta smart doska',
      projectors: '14 ta proyektor',
      library: 'Axborot-resurs markazi',
      libraryText: 'Mustaqil ta’lim va ilmiy izlanishlar uchun resurslar.',
      departments: 'Kafedralar',
      departmentsText: 'Kafedralar faoliyati va ta’lim yo‘nalishlari.',
      admission: 'Qabul',
      admissionText: 'Abituriyentlar uchun ma’lumotlar.',
      gallery: 'Fotogalereya',
      galleryText: 'Litsey hayoti va tadbirlardan lavhalar.',
      telegram: 'Telegram kanalimiz',
      more: 'Batafsil',
    },
    ru: {
      badge: 'ЧИРЧИКСКИЙ ГОСУДАРСТВЕННЫЙ ПЕДАГОГИЧЕСКИЙ УНИВЕРСИТЕТ',
      title: 'АКАДЕМИЧЕСКИЙ ЛИЦЕЙ',
      intro: 'Современные знания, высокая духовность и конкурентоспособное будущее!',
      about: 'О лицее',
      quality: 'Портал качества',
      aboutTitle: 'О нас',
      aboutText:
        'Академический лицей Чирчикского государственного педагогического университета — образовательное учреждение, направленное на развитие интеллектуального потенциала молодёжи, углубление знаний и формирование самостоятельного мышления.',
      numbers: 'Возможности лицея',
      directions: 'Образование и направления деятельности',
      directionText: 'Информация об учебном процессе и образовательной среде.',
      news: 'Последние новости',
      newsText: 'Новости, мероприятия и объявления из жизни лицея.',
      allNews: 'Все новости',
      accreditation: 'Обеспечение качества образования',
      accreditationText:
        'Критерии аккредитации, индикаторы, внутреннее и внешнее оценивание, подтверждающие документы.',
      indicators: 'Критерии и индикаторы',
      documents: 'Документы',
      monitoring: 'Мониторинг качества',
      contact: 'Связаться с нами',
      contactText: 'Адрес, телефон и контактная информация.',
      address: 'Ташкентская область, город Чирчик, улица Ш. Рашидова, дом 24',
      phone: '+998 55 903 01 25',
      computer: 'Компьютерные классы',
      computers: '26 компьютеров',
      boards: '5 интерактивных досок',
      projectors: '14 проекторов',
      library: 'Информационно-ресурсный центр',
      libraryText: 'Ресурсы для самостоятельного обучения и исследований.',
      departments: 'Кафедры',
      departmentsText: 'Деятельность кафедр и направления обучения.',
      admission: 'Приём',
      admissionText: 'Информация для абитуриентов.',
      gallery: 'Фотогалерея',
      galleryText: 'Фотографии из жизни лицея и мероприятий.',
      telegram: 'Наш Telegram-канал',
      more: 'Подробнее',
    },
    en: {
      badge: 'CHIRCHIQ STATE PEDAGOGICAL UNIVERSITY',
      title: 'ACADEMIC LYCEUM',
      intro: 'Modern knowledge, strong values and a competitive future!',
      about: 'About the lyceum',
      quality: 'Quality portal',
      aboutTitle: 'About us',
      aboutText:
        'The Academic Lyceum of Chirchiq State Pedagogical University is an educational institution focused on developing students’ intellectual potential, deep knowledge and independent thinking.',
      numbers: 'Our facilities',
      directions: 'Education and activities',
      directionText: 'Explore information about the learning process and educational environment.',
      news: 'Latest news',
      newsText: 'News, events and announcements from the lyceum.',
      allNews: 'All news',
      accreditation: 'Quality assurance in education',
      accreditationText:
        'Explore accreditation criteria, indicators, internal and external assessment and supporting evidence.',
      indicators: 'Criteria and indicators',
      documents: 'Documents',
      monitoring: 'Quality monitoring',
      contact: 'Contact us',
      contactText: 'Address, phone number and contact information.',
      address: '24 Sh. Rashidov Street, Chirchiq, Tashkent Region, Uzbekistan',
      phone: '+998 55 903 01 25',
      computer: 'Computer labs',
      computers: '26 computers',
      boards: '5 smart boards',
      projectors: '14 projectors',
      library: 'Information Resource Centre',
      libraryText: 'Resources for independent learning and research.',
      departments: 'Departments',
      departmentsText: 'Department activities and study areas.',
      admission: 'Admissions',
      admissionText: 'Information for prospective students.',
      gallery: 'Photo gallery',
      galleryText: 'Photos of lyceum life and events.',
      telegram: 'Our Telegram channel',
      more: 'Learn more',
    },
  }[locale];

  const facilities = [
    { number: '02', title: content.computer, detail: content.computers },
    { number: '05', title: content.boards, detail: locale==='uz'?'Ta’lim jarayonida foydalaniladigan interaktiv texnologiyalar':locale==='ru'?'Интерактивные технологии для учебного процесса':'Interactive technology for teaching' },
    { number: '14', title: content.projectors, detail: locale==='uz'?'O‘quv materiallarini namoyish etish vositalari':locale==='ru'?'Средства визуализации учебных материалов':'Visual teaching equipment' },
    { number: '100', title: 'Mbit/s', detail: locale==='uz'?'UZTELECOM internet aloqasi':locale==='ru'?'Интернет-соединение UZTELECOM':'UZTELECOM internet connection' },
  ];

  const links = [
    { href: `/${locale}/departments`, title: content.departments, text: content.departmentsText, icon: '01' },
    { href: `/${locale}/library`, title: content.library, text: content.libraryText, icon: '02' },
    { href: `/${locale}/admission`, title: content.admission, text: content.admissionText, icon: '03' },
    { href: `/${locale}/gallery`, title: content.gallery, text: content.galleryText, icon: '04' },
    { href: `/${locale}/documents`, title: content.documents, text: content.documents, icon: '05' },
    { href: `/${locale}/contact`, title: content.contact, text: content.contactText, icon: '06' },
  ];

  return (
    <SiteShell locale={locale}>
      <main>
        <section className="hero">
          <div className="container">
            <div className="eyebrow">{content.badge}</div>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            <div className="actions">
              <Link className="btn" href={`/${locale}/about`}>
                {content.about}
              </Link>
              <Link className="btn outline" href={`/${locale}/quality`}>
                {content.quality}
              </Link>
            </div>
          </div>
        </section>



        <section className="section home-news" aria-label="Latest lyceum news">
          <div className="container">
            <div className="sectionhead">
              <div>
                <h2>{locale === 'uz' ? 'So‘nggi yangiliklar va fotolavhalar' : locale === 'ru' ? 'Последние новости и фотографии' : 'Latest news and photos'}</h2>
                <p className="sub">{locale === 'uz' ? 'Rasmiy @chdpial Telegram kanalidan' : locale === 'ru' ? 'Из официального Telegram-канала @chdpial' : 'From the official @chdpial Telegram channel'}</p>
              </div>
              <Link className="btn outline" style={{background:'#12375e',color:'#fff',borderColor:'#12375e'}} href={`/${locale}/news`}>{content.allNews}</Link>
            </div>
            <div className="grid">
              {[
                { id: '16819', title: locale === 'uz' ? 'Yangi o‘quv yilining boshlanishi' : locale === 'ru' ? 'Начало нового учебного года' : 'Beginning of the new academic year' },
                { id: '16609', title: locale === 'uz' ? '2026/2027-o‘quv yili uchun qabul' : locale === 'ru' ? 'Приём на 2026/2027 учебный год' : 'Admissions for 2026/2027' },
                { id: '16705', title: locale === 'uz' ? 'Akkreditatsiya bo‘yicha seminar-trening' : locale === 'ru' ? 'Семинар-тренинг по аккредитации' : 'Accreditation training seminar' },
              ].map((post, index) => (
                <article className="card telegram-news-card" key={post.id}>
                  <h3>{post.title}</h3>
                  <iframe
                    src={`https://t.me/chdpial/${post.id}?embed=1`}
                    title={post.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    width="100%"
                    height="430"
                    frameBorder="0"
                    scrolling="no"
                    allowFullScreen
                  />
                  <a href={`https://t.me/chdpial/${post.id}`} target="_blank" rel="noreferrer">
                    {locale === 'uz' ? 'Telegramdagi asl xabarni ko‘rish' : locale === 'ru' ? 'Открыть оригинал в Telegram' : 'View original Telegram post'} ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>        <section className="section home-shortcuts">
          <div className="container shortcut-grid">
            <Link href={`/${locale}/admission`} className="shortcut-card">
              <span className="shortcut-kicker">{locale === 'uz' ? 'ABITURIYENTLAR UCHUN' : locale === 'ru' ? 'АБИТУРИЕНТАМ' : 'FOR APPLICANTS'}</span>
              <strong>{content.admission}</strong>
              <span>{locale === 'uz' ? 'Qabul tartibi va kerakli ma’lumotlar' : locale === 'ru' ? 'Порядок приёма и полезная информация' : 'Admission process and useful information'}</span>
              <b>↗</b>
            </Link>
            <Link href={`/${locale}/departments`} className="shortcut-card">
              <span className="shortcut-kicker">{locale === 'uz' ? 'TA’LIM JARAYONI' : locale === 'ru' ? 'ОБРАЗОВАТЕЛЬНЫЙ ПРОЦЕСС' : 'LEARNING'}</span>
              <strong>{content.departments}</strong>
              <span>{content.departmentsText}</span>
              <b>↗</b>
            </Link>
            <Link href={`/${locale}/quality`} className="shortcut-card shortcut-featured">
              <span className="shortcut-kicker">{locale === 'uz' ? 'OCHIQ VA SHAFFOF FAOLIYAT' : locale === 'ru' ? 'ОТКРЫТАЯ И ПРОЗРАЧНАЯ ДЕЯТЕЛЬНОСТЬ' : 'OPEN AND TRANSPARENT'}</span>
              <strong>{content.quality}</strong>
              <span>{content.accreditationText}</span>
              <b>↗</b>
            </Link>
          </div>
        </section>

        <section className="section home-announcements">
          <div className="container">
            <div className="sectionhead">
              <div>
                <h2>{locale === 'uz' ? 'So‘nggi e’lonlar' : locale === 'ru' ? 'Последние объявления' : 'Latest announcements'}</h2>
                <p className="sub">{locale === 'uz' ? 'O‘quvchilar, ota-onalar va pedagoglar uchun rasmiy xabarlar.' : locale === 'ru' ? 'Официальная информация для учащихся, родителей и педагогов.' : 'Official information for students, parents and teachers.'}</p>
              </div>
              <Link className="btn outline dark-outline" href={`/${locale}/announcements`}>{locale === 'uz' ? 'Barcha e’lonlar' : locale === 'ru' ? 'Все объявления' : 'All announcements'}</Link>
            </div>
            <div className="announcement-panel">
              <div className="announcement-mark">!</div>
              <div>
                <strong>{locale === 'uz' ? 'Rasmiy e’lonlar bo‘limi' : locale === 'ru' ? 'Раздел официальных объявлений' : 'Official announcements'}</strong>
                <p>{locale === 'uz' ? 'Litsey faoliyatiga oid tasdiqlangan e’lonlar ushbu bo‘limda joylashtiriladi.' : locale === 'ru' ? 'Утверждённые объявления о деятельности лицея публикуются в этом разделе.' : 'Approved announcements about lyceum activities are published in this section.'}</p>
              </div>
              <Link href={`/${locale}/announcements`}>{content.more} →</Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sectionhead">
              <div>
                <h2>{content.aboutTitle}</h2>
                <p className="sub">{content.aboutText}</p>
              </div>
            </div>
            <div className="grid">
              {facilities.map((item) => (
                <article className="card" key={item.number}>
                  <div className="iconbox">{item.number}</div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sectionhead">
              <div>
                <h2>{content.directions}</h2>
                <p className="sub">{content.directionText}</p>
              </div>
            </div>
            <div className="grid">
              {links.map((item) => (
                <Link className="card" href={item.href} key={item.href}>
                  <div className="iconbox">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span>{content.more} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section qualityband">
          <div className="container">
            <div className="sectionhead">
              <div>
                <h2>{content.accreditation}</h2>
                <p className="sub">{content.accreditationText}</p>
              </div>
              <Link className="btn" href={`/${locale}/quality`}>
                {content.quality}
              </Link>
            </div>
            <div className="grid">
              <Link className="card" href={`/${locale}/quality/indicators`}>
                <h3>{content.indicators}</h3>
                <p>{content.accreditationText}</p>
              </Link>
              <Link className="card" href={`/${locale}/quality/reports`}>
                <h3>{content.documents}</h3>
                <p>{content.documents}</p>
              </Link>
              <Link className="card" href={`/${locale}/quality/monitoring`}>
                <h3>{content.monitoring}</h3>
                <p>{content.monitoring}</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="card">
              <h2>{content.contact}</h2>
              <p className="sub">{content.contactText}</p>
              <p style={{ marginTop: 16 }}>{content.address}</p>
              <p style={{ marginTop: 8 }}>
                <a href="tel:+998559030125">{content.phone}</a>
              </p>
              <p style={{ marginTop: 8 }}>
                <a href="https://t.me/chdpial" target="_blank" rel="noreferrer">
                  @chdpial
                </a>
              </p>
              <div className="actions">
                <Link className="btn" href={`/${locale}/contact`}>
                  {content.more}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
