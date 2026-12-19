import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

type Post = { id:string; title:string; text:string; date:string; image:string|null; url:string };

function decode(value:string) {
  return value.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)));
}
function plainText(html:string) {
  return decode(html.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<[^>]*>/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s+/g,'\n').trim());
}
function imageUrl(value:string) {
  const decoded=decode(value);
  return decoded.startsWith('//')?'https:'+decoded:decoded;
}
async function getPosts():Promise<Post[]> {
  try {
    const response = await fetch('https://t.me/s/chdpial', { next:{ revalidate:300 }, headers:{'user-agent':'Mozilla/5.0 CHDPU-Lyceum-News/1.0'} });
    if (!response.ok) return [];
    const html = await response.text();
    const blocks = html.match(/<div class="tgme_widget_message_wrap[\s\S]*?(?=<div class="tgme_widget_message_wrap|$)/g) || [];
    const posts:Post[] = [];
    for (const block of blocks) {
      const postMatch = block.match(/data-post="chdpial\/(\d+)"/);
      if (!postMatch) continue;
      const id = postMatch[1];
      const textMatch = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
      if (!textMatch) continue;
      // Faqat post matnining o'zida @chdpial belgisi bor xabarlar olinadi.
      const rawText = textMatch[1];
      if (!/@chdpial\b/i.test(plainText(rawText))) continue;
      const text = plainText(rawText).replace(/\n{3,}/g,'\n\n');
      if (!text) continue;
      const title = (text.split('\n').map(s=>s.trim()).find(s=>s && !/^@chdpial\b/i.test(s)) || 'CHDPU akademik litseyi yangiligi').slice(0,150);
      const dateMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
      const date = dateMatch ? dateMatch[1] : '';
      const photoMatch = block.match(/class="tgme_widget_message_photo[^"]*"[^>]*style="[^"]*background-image:\s*url\(['"]?([^'")]+)['"]?\)/i)
        || block.match(/<img[^>]+class="tgme_widget_message_photo"[^>]+src="([^"]+)"/i);
      posts.push({id,title,text,date,image:photoMatch?imageUrl(photoMatch[1]):null,url:'https://t.me/chdpial/'+id});
      if(posts.length>=12) break;
    }
    return posts;
  } catch { return []; }
}
const labels = {
  uz:{heading:'So‘nggi yangiliklar',lead:'Rasmiy Telegram kanalida @chdpial belgisi bilan e’lon qilingan xabarlar.',all:'Barcha yangiliklar',more:'Batafsil',source:'Manba: rasmiy Telegram kanal',hero:'CHDPU AKADEMIK LITSEYI',tagline:'Sifatli ta’lim — yuksak natija va kelajak sari ishonchli qadam.'},
  ru:{heading:'Последние новости',lead:'Публикации официального Telegram-канала с отметкой @chdpial.',all:'Все новости',more:'Подробнее',source:'Источник: официальный Telegram-канал',hero:'АКАДЕМИЧЕСКИЙ ЛИЦЕЙ ЧГПУ',tagline:'Качественное образование — уверенный шаг к успешному будущему.'},
  en:{heading:'Latest news',lead:'Official Telegram channel posts marked with @chdpial.',all:'All news',more:'Read more',source:'Source: official Telegram channel',hero:'CHDPU ACADEMIC LYCEUM',tagline:'Quality education, strong values and a confident step towards the future.'}
};
export async function TelegramNews({locale,compact=false}:{locale:Locale;compact?:boolean}) {
  const posts=await getPosts();
  const t=labels[locale];
  const shown=compact?posts.slice(0,4):posts;
  const heroImage=posts.find(post=>post.image)?.image;
  return <>
    {compact && <section className="news-hero" style={heroImage?{backgroundImage:`linear-gradient(90deg,rgba(5,35,69,.94) 0%,rgba(5,35,69,.78) 42%,rgba(5,35,69,.12) 100%),url("${heroImage}")`}:undefined}>
      <div className="container news-hero-inner">
        <span className="hero-kicker">CHIRCHIQ DAVLAT PEDAGOGIKA UNIVERSITETI</span>
        <h1>{t.hero}</h1>
        <p>{t.tagline}</p>
        <div className="hero-actions">
          <Link className="hero-button" href={`/${locale}/about`}>{locale==='uz'?'Litsey haqida':locale==='ru'?'О лицее':'About the lyceum'}</Link>
          <Link className="hero-button hero-button-light" href={`/${locale}/quality`}>{locale==='uz'?'Ta’lim sifati':locale==='ru'?'Качество образования':'Education quality'}</Link>
        </div>
      </div>
    </section>}
    <section className="section home-news">
      <div className="container">
        <div className="sectionhead"><div><h2>{t.heading}</h2><p className="sub">{t.lead}</p></div>{compact&&<Link className="btn outline dark-outline" href={'/'+locale+'/news'}>{t.all}</Link>}</div>
        {shown.length===0?<div className="card"><p>{locale==='uz'?'Hozircha post matnida @chdpial belgisi mavjud bo‘lgan yangilik topilmadi.':locale==='ru'?'Пока не найдено новостей, в тексте которых есть отметка @chdpial.':'No news with the @chdpial tag in the post text was found yet.'}</p><p style={{marginTop:10}}><a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial →</a></p></div>:
        <div className="telegram-news-grid">{shown.map(post=><article className="telegram-post-card" key={post.id}>
          {post.image?<a href={post.url} target="_blank" rel="noreferrer" className="telegram-post-image-link"><img className="telegram-post-image" src={post.image} alt={post.title}/></a>:<div className="telegram-post-noimage">CHDPU</div>}
          <div className="telegram-post-content">
            <p className="telegram-post-date">{post.date?new Date(post.date).toLocaleDateString(locale==='uz'?'uz-UZ':locale==='ru'?'ru-RU':'en-GB',{day:'2-digit',month:'2-digit',year:'numeric'}):''}</p>
            <h3>{post.title}</h3>
            <p className="telegram-post-excerpt">{post.text.length>210?post.text.slice(0,210).trim()+'…':post.text}</p>
            <details className="telegram-post-details"><summary>{t.more}</summary><div className="telegram-post-full">{post.text}</div><a href={post.url} target="_blank" rel="noreferrer">@chdpial — Telegram</a></details>
          </div>
        </article>)}</div>}
        <p className="telegram-source-note">{t.source}: <a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial</a></p>
      </div>
    </section>
  </>;
}
