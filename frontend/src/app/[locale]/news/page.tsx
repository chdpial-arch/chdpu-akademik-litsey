import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';

const news = {
 uz: {
  title:'Yangiliklar', lead:'Chirchiq davlat pedagogika universiteti akademik litseyi hayotidagi rasmiy xabarlar.',
  items:[
   {date:'2026-yil 2-sentabr',tag:'O‘quv yili',title:'2026/2027-o‘quv yili boshlandi',body:'Akademik litseyda yangi o‘quv yilining boshlanishi va O‘zbekiston Respublikasi mustaqilligining 35 yilligiga bag‘ishlangan “Yagona Vatan, yagona xalq bo‘lib, yangi hayot va kelajak yaratamiz!” shiori ostida bayram tadbiri tashkil etildi. Tadbirda 1- va 2-bosqich o‘quvchilari, litsey jamoasi hamda ota-onalar ishtirok etdi. Tadbirni direktor D.U. Zakirov kirish so‘zi bilan ochdi.',url:'https://t.me/s/chdpial?before=16819'},
   {date:'2026-yil 10-iyul',tag:'Qabul-2026',title:'2026/2027-o‘quv yili uchun qabul yakunlari',body:'Rasmiy kanal xabariga ko‘ra, hujjatlar qabuli 2026-yil 10-iyul kuni yakunlangan. Jami 487 ta ariza topshirilgan, qabul kvotasi 189 nafar etib belgilangan. Tanlov ko‘rsatkichi har bir o‘ringa o‘rtacha 2,6 nafar abituriyentni tashkil etgan.',url:'https://t.me/s/chdpial/16609'},
   {date:'2026-yil 23–25-iyul',tag:'Ta’lim sifati',title:'Akkreditatsiya bo‘yicha seminar-treningda ishtirok',body:'Ta’lim sifatini ta’minlash milliy agentligi tomonidan davlat akkreditatsiyasidan o‘tishi rejalashtirilgan ta’lim tashkilotlari mas’ul xodimlari uchun ichki baholashni tashkil etish va o‘tkazish bo‘yicha seminar-trening tashkil etildi. Unda CHDPU akademik litseyidan mas’ul xodim A. Xodjayev ishtirok etdi.',url:'https://t.me/s/chdpial?before=16705'},
   {date:'2026-yil 17-aprel',tag:'Yoshlar',title:'“Yosh qutqaruvchi” musobaqasining viloyat bosqichi',body:'Toshkent viloyati Favqulodda vaziyatlar boshqarmasining Chirchiq shahar maxsus qutqaruv otryadida “Yosh qutqaruvchi” musobaqasining viloyat hududiy bosqichi o‘tkazildi. Tadbir yoshlarning fuqaro muhofazasi bo‘yicha bilim va favqulodda vaziyatlarda to‘g‘ri harakat qilish ko‘nikmalarini rivojlantirishga qaratildi.',url:'https://t.me/s/chdpial?before=16076'}
  ],
  source:'Manba: akademik litseyning rasmiy Telegram kanali. Xabarlar mazmuni tahririy imlo va uslub jihatidan tartiblandi; faktlar va sanalar saqlandi.'
 },
 ru: {
  title:'Новости',lead:'Официальные сообщения из жизни академического лицея Чирчикского государственного педагогического университета.',
  items:[
   {date:'2 сентября 2026 года',tag:'Учебный год',title:'Начался 2026/2027 учебный год',body:'В академическом лицее состоялось праздничное мероприятие, посвящённое началу нового учебного года и 35-летию независимости Республики Узбекистан под девизом «Единая Родина, единый народ — создаём новую жизнь и будущее!». В мероприятии приняли участие учащиеся I и II курсов, коллектив лицея и родители. С приветственным словом выступил директор Д.У. Закиров.',url:'https://t.me/s/chdpial?before=16819'},
   {date:'10 июля 2026 года',tag:'Приём-2026',title:'Итоги приёма на 2026/2027 учебный год',body:'Согласно сообщению официального Telegram-канала, приём документов завершился 10 июля 2026 года. Всего было подано 487 заявлений при утверждённой квоте 189 мест. Средний конкурс составил 2,6 абитуриента на одно место.',url:'https://t.me/s/chdpial/16609'},
   {date:'23–25 июля 2026 года',tag:'Качество образования',title:'Участие в семинаре-тренинге по аккредитации',body:'Национальным агентством по обеспечению качества образования был организован семинар-тренинг для ответственных сотрудников образовательных организаций по организации и проведению внутренней оценки в рамках государственной аккредитации. В мероприятии от академического лицея ЧГПУ принял участие ответственный сотрудник А. Ходжаев.',url:'https://t.me/s/chdpial?before=16705'},
   {date:'17 апреля 2026 года',tag:'Молодёжь',title:'Областной этап соревнования «Юный спасатель»',body:'На базе специального спасательного отряда городского управления по чрезвычайным ситуациям Чирчика состоялся областной этап соревнования «Юный спасатель». Мероприятие направлено на развитие знаний учащихся в области гражданской защиты и навыков правильных действий в чрезвычайных ситуациях.',url:'https://t.me/s/chdpial?before=16076'}
  ],
  source:'Источник: официальный Telegram-канал академического лицея. Тексты отредактированы по орфографии и стилю без изменения дат и фактов.'
 },
 en: {
  title:'News',lead:'Official updates from the Academic Lyceum of Chirchiq State Pedagogical University.',
  items:[
   {date:'2 September 2026',tag:'Academic year',title:'The 2026/2027 academic year began',body:'The lyceum held a ceremony marking the start of the new academic year and the 35th anniversary of Uzbekistan’s independence. The event was attended by first- and second-year students, staff and parents. Director D. U. Zakirov delivered the opening remarks.',url:'https://t.me/s/chdpial?before=16819'},
   {date:'10 July 2026',tag:'Admissions 2026',title:'Admission results for the 2026/2027 academic year',body:'According to the official Telegram channel, applications closed on 10 July 2026. A total of 487 applications were submitted for 189 available places, representing an average of 2.6 applicants per place.',url:'https://t.me/s/chdpial/16609'},
   {date:'23–25 July 2026',tag:'Education quality',title:'Participation in an accreditation training seminar',body:'The National Agency for Quality Assurance in Education held a training seminar for staff responsible for internal evaluation at institutions scheduled for state accreditation. A. Khodjayev represented the Academic Lyceum of CSPU.',url:'https://t.me/s/chdpial?before=16705'},
   {date:'17 April 2026',tag:'Youth',title:'Regional stage of the “Young Rescuer” competition',body:'The regional stage of the “Young Rescuer” competition took place at the special rescue unit of the Chirchiq City Emergency Situations Department. The event aimed to strengthen students’ civil-protection knowledge and emergency-response skills.',url:'https://t.me/s/chdpial?before=16076'}
  ],
  source:'Source: the lyceum’s official Telegram channel. Texts have been edited for clarity without changing the reported dates or facts.'
 }
} as const;

export default async function News({params}:{params:Promise<{locale:string}>}) {
 const {locale:raw}=await params;
 const l=(['uz','ru','en'].includes(raw)?raw:'uz') as Locale;
 const data=news[l];
 return <SiteShell locale={l}><main><section className="pagehero"><div className="container"><p className="eyebrow">CHDPU · {l.toUpperCase()}</p><h1>{data.title}</h1><p>{data.lead}</p></div></section><section className="section"><div className="container"><div className="grid">{data.items.map((item)=><article className="card" key={item.title}><div className="eyebrow">{item.tag}</div><p className="sub">{item.date}</p><h2 style={{fontSize:22,marginTop:10}}>{item.title}</h2><p style={{marginTop:12}}>{item.body}</p><p style={{marginTop:16}}><a href={item.url} target="_blank" rel="noreferrer">{l==='uz'?'Telegramdagi manba':l==='ru'?'Источник в Telegram':'Telegram source'} ↗</a></p></article>)}</div><div className="card" style={{marginTop:24}}><p>{data.source}</p><p style={{marginTop:12}}><Link href={`/${l}`}>{l==='uz'?'Bosh sahifaga qaytish':l==='ru'?'На главную':'Back to home'}</Link> · <a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial</a></p></div></div></section></main></SiteShell>;
}