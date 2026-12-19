import type { Locale } from '@/lib/i18n';

type Post = { id:string; title:string; text:string; date:string; image:string|null; url:string };

function decode(value:string) {
  return value
    .replace(/&nbsp;/g,' ')
    .replace(/&amp;/g,'&')
    .replace(/&quot;/g,'"')
    .replace(/&#39;|&apos;/g,"'")
    .replace(/&lt;/g,'<')
    .replace(/&gt;/g,'>')
    .replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)));
}
function plainText(html:string) {
  return decode(html
    .replace(/<br\s*\/?\s*>/gi,'\n')
    .replace(/<\/p>/gi,'\n')
    .replace(/<[^>]*>/g,' ')
    .replace(/[ \t]+/g,' ')
    .replace(/\n\s+/g,'\n')
    .trim());
}
function imageUrl(value:string) {
  const decoded=decode(value);
  return decoded.startsWith('//')?'https:'+decoded:decoded;
}
function firstPhoto(block:string):string|null {
  // Telegram odatda birinchi suratni photo_wrap elementining background-image
  // atributida beradi. Butun post blokidan birinchi rasm manzilini olamiz.
  const match=block.match(/background-image\s*:\s*url\(\s*['"]?([^'")\s]+)['"]?\s*\)/i)
    || block.match(/<img[^>]+src=['"]([^'"]+)['"]/i);
  return match ? imageUrl(match[1]) : null;
}
async function getPosts():Promise<Post[]> {
  try {
    const response = await fetch('https://t.me/s/chdpial', {
      next:{ revalidate:300 },
      headers:{'user-agent':'Mozilla/5.0 CHDPU-Lyceum-News/1.0'}
    });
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
      const text = plainText(textMatch[1]).replace(/\n{3,}/g,'\n\n');
      // Faqat post matnida @chdpial manzili ko'rsatilgan xabarlar olinadi.
      if (!/@chdpial\b/i.test(text) || !text) continue;
      const title = (text.split('\n').map(s=>s.trim()).find(s=>s && !/^@chdpial\b/i.test(s))
        || 'CHDPU akademik litseyi yangiligi').slice(0,150);
      const dateMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
      posts.push({
        id,
        title,
        text,
        date:dateMatch ? dateMatch[1] : '',
        image:firstPhoto(block),
        url:'https://t.me/chdpial/'+id
      });
      if(posts.length>=12) break;
    }
    return posts;
  } catch {
    return [];
  }
}
const labels = {
  uz:{heading:'So‘nggi yangiliklar',lead:'Rasmiy Telegram kanalida @chdpial belgisi bilan e’lon qilingan xabarlar.',all:'Barcha yangiliklar',more:'Batafsil',source:'Manba: rasmiy Telegram kanal',empty:'Hozircha post matnida @chdpial belgisi mavjud bo‘lgan yangilik topilmadi.',telegram:'Telegram kanalida ochish'},
  ru:{heading:'Последние новости',lead:'Публикации официального Telegram-канала с отметкой @chdpial.',all:'Все новости',more:'Подробнее',source:'Источник: официальный Telegram-канал',empty:'Пока не найдено публикаций с отметкой @chdpial в тексте.',telegram:'Открыть в Telegram'},
  en:{heading:'Latest news',lead:'Official Telegram channel posts marked with @chdpial.',all:'All news',more:'Read more',source:'Source: official Telegram channel',empty:'No posts containing the @chdpial tag were found yet.',telegram:'Open in Telegram'}
};
export async function TelegramNews({locale,compact=false}:{locale:Locale;compact?:boolean}) {
  const posts=await getPosts();
  const t=labels[locale];
  const shown=compact?posts.slice(0,4):posts;
  return <section className="section home-news">
    <div className="container">
      <div className="sectionhead">
        <div><h2>{t.heading}</h2><p className="sub">{t.lead}</p></div>
      </div>
      {shown.length===0
        ? <div className="card"><p>{t.empty}</p><p style={{marginTop:10}}><a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial →</a></p></div>
        : <div className="telegram-news-grid">{shown.map(post=><article className="telegram-post-card" key={post.id}>
          {post.image
            ? <a href={post.url} target="_blank" rel="noreferrer" className="telegram-post-image-link" aria-label={post.title}>
                <img className="telegram-post-image" src={post.image} alt={post.title} loading="lazy"/>
              </a>
            : <div className="telegram-post-noimage">CHDPU</div>}
          <div className="telegram-post-content">
            <p className="telegram-post-date">{post.date?new Date(post.date).toLocaleDateString(locale==='uz'?'uz-UZ':locale==='ru'?'ru-RU':'en-GB',{day:'2-digit',month:'2-digit',year:'numeric'}):''}</p>
            <h3>{post.title}</h3>
            <p className="telegram-post-excerpt">{post.text.length>210?post.text.slice(0,210).trim()+'…':post.text}</p>
            <details className="telegram-post-details">
              <summary>{t.more}</summary>
              <div className="telegram-post-full">
                {post.image&&<img className="telegram-post-detail-image" src={post.image} alt={post.title}/>}
                <p>{post.text}</p>
              </div>
              <a href={post.url} target="_blank" rel="noreferrer">{t.telegram} ↗</a>
            </details>
          </div>
        </article>)}</div>}
      <p className="telegram-source-note">{t.source}: <a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial</a></p>
    </div>
  </section>;
}
