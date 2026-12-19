import { SiteShell } from '@/components/SiteShell';
import { TelegramNews } from '@/components/TelegramNews';
import { type Locale } from '@/lib/i18n';

export default async function News({params}:{params:Promise<{locale:string}>}) {
  const {locale:raw}=await params;
  const l=(['uz','ru','en'].includes(raw)?raw:'uz') as Locale;
  const title=l==='uz'?'Yangiliklar':l==='ru'?'Новости':'News';
  const lead=l==='uz'?'Litsey hayotidagi rasmiy yangiliklar va xabarlar.':l==='ru'?'Официальные новости и сообщения из жизни лицея.':'Official news and updates from the lyceum.';
  return <SiteShell locale={l}><main><section className="pagehero"><div className="container"><p className="eyebrow">CHDPU · {l.toUpperCase()}</p><h1>{title}</h1><p>{lead}</p></div></section><TelegramNews locale={l}/></main></SiteShell>;
}
