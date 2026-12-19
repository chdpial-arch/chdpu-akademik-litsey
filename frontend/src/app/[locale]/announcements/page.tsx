import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';

const copy = {
 uz: { title:'E’lonlar', lead:'CHDPU akademik litseyining rasmiy e’lonlari', text:'Litsey faoliyatiga oid e’lonlar va muhim xabarlarni rasmiy Telegram kanalimiz orqali ham kuzatib boring.', source:'Rasmiy Telegram kanaliga o‘tish' },
 ru: { title:'Объявления', lead:'Официальные объявления академического лицея ЧГПУ', text:'Следите за объявлениями и важными сообщениями о деятельности лицея также в нашем официальном Telegram-канале.', source:'Открыть официальный Telegram-канал' },
 en: { title:'Announcements', lead:'Official announcements of CSPU Academic Lyceum', text:'You can also follow official announcements and important updates about the lyceum on our Telegram channel.', source:'Open the official Telegram channel' }
} as const;

export default async function Announcements({params}:{params:Promise<{locale:string}>}) {
 const {locale:raw}=await params;
 const locale=(['uz','ru','en'].includes(raw)?raw:'uz') as Locale;
 const t=copy[locale];
 return <SiteShell locale={locale}><main>
  <section className="pagehero"><div className="container"><p className="eyebrow">CHDPU · {locale.toUpperCase()}</p><h1>{t.title}</h1><p>{t.lead}</p></div></section>
  <section className="section"><div className="container">
   <div className="announcement-panel"><div className="announcement-mark">!</div><div><strong>{t.title}</strong><p>{t.text}</p></div><a href="https://t.me/chdpial" target="_blank" rel="noreferrer">{t.source} ↗</a></div>
   <div className="card" style={{marginTop:24,padding:0,overflow:'hidden'}}><iframe title="CHDPU Academic Lyceum Telegram announcements" src="https://t.me/s/chdpial" width="100%" height="760" frameBorder="0" scrolling="yes" style={{display:'block',border:0,background:'#fff'}} /></div>
  </div></section>
 </main></SiteShell>;
}
