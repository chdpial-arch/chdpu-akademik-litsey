import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

type Post = { id:string; title:string; text:string; date:string; image:string; url:string };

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
  const decoded=decode(value.trim()).replace(/\\u0026/g,'&');
  return decoded.startsWith('//')?'https:'+decoded:decoded;
}

function firstPhoto(block:string):string|null {
  // Use RegExp constructors to avoid TSX parsing ambiguity around HTML closing tags.
  const wrapperPattern = new RegExp('<a[^>]*tgme_widget_message_photo_wrap[^>]*>[\\s\\S]*?<\\/a>', 'gi');
  const photoMarkup = block.match(wrapperPattern) || [];
  const backgroundPattern = new RegExp("background-image\\s*:\\s*url\\(\\s*(['\"]?)(.*?)\\1\\s*\\)", 'gi');
  for (const markup of photoMarkup) {
    const urls = [...markup.matchAll(backgroundPattern)];
    for (const match of urls) {
      const url=imageUrl(match[2]);
      if (/^https:\/\/(?:cdn\d*\.)?(?:telesco\.pe|telegram-cdn\.org)\//i.test(url)) return url;
    }
    const photoImg=markup.match(/<img[^>]+src=['"]([^'"]+)['"]/i);
    if(photoImg?.[1]) {
      const url=imageUrl(photoImg[1]);
      if (/^https:\/\/(?:cdn\d*\.)?(?:telesco\.pe|telegram-cdn\.org)\//i.test(url)) return url;
    }
  }
  return null;
}
async function getPosts():Promise<Post[]> {
  try {
    const posts:Post[] = [];
    const seen = new Set<string>();
    let before:number|undefined;
    // Telegram sahifalarini ketma-ket ko‘rib, eng yangi 20 ta mos rasmli postni yig‘amiz.
    for (let page=0; page<10 && posts.length<20; page++) {
      const url = before ? `https://t.me/s/chdpial?before=${before}` : 'https://t.me/s/chdpial';
      const response = await fetch(url, {
        next:{ revalidate:180 },
        headers:{'user-agent':'Mozilla/5.0 (compatible; CHDPU-Lyceum-News/1.0)'}
      });
      if (!response.ok) break;
      const html = await response.text();
      const blocks = html.match(/<div class="tgme_widget_message_wrap[\s\S]*?(?=<div class="tgme_widget_message_wrap|$)/g) || [];
      if (!blocks.length) break;
      let oldestOnPage:number|undefined;
      for (const block of blocks) {
        const postMatch = block.match(/data-post="chdpial\/(\d+)"/);
        if (!postMatch) continue;
        const id = postMatch[1];
        oldestOnPage = Number(id);
        if (seen.has(id)) continue;
        const textMatch = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
        if (!textMatch) continue;
        const text = plainText(textMatch[1]).replace(/\n{3,}/g,'\n\n');
        if (!text || !/@chdpial\b/i.test(text)) continue;
        const image = firstPhoto(block);
        if (!image) continue;
        const title = (text.split('\n').map(s=>s.trim()).find(s=>s && !/^@chdpial\b/i.test(s))
          || 'CHDPU akademik litseyi yangiligi').slice(0,150);
        const dateMatch = block.match(/<time[^>]*datetime="([^"]+)"/i);
        posts.push({
          id, title, text, date:dateMatch ? dateMatch[1] : '', image,
          url:'https://t.me/chdpial/'+id
        });
        seen.add(id);
        if(posts.length>=20) break;
      }
      if (!oldestOnPage || (before && oldestOnPage>=before)) break;
      before=oldestOnPage;
    }
    return posts;
  } catch {
    return [];
  }
}

const labels = {
  uz:{heading:'So‘nggi yangiliklar',lead:'Rasmiy Telegram kanalida @chdpial belgisi bilan e’lon qilingan so‘nggi 20 ta rasmli xabar.',all:'Barcha yangiliklar',more:'Batafsil',source:'Manba: rasmiy Telegram kanal',empty:'Hozircha @chdpial belgisi va rasmga ega yangiliklar topilmadi.',telegram:'Telegram kanalida ochish'},
  ru:{heading:'Последние новости',lead:'Последние 20 публикаций с фотографиями и отметкой @chdpial в официальном Telegram-канале.',all:'Все новости',more:'Подробнее',source:'Источник: официальный Telegram-канал',empty:'Публикации с фотографиями и отметкой @chdpial пока не найдены.',telegram:'Открыть в Telegram'},
  en:{heading:'Latest news',lead:'The 20 latest photo posts marked @chdpial in the official Telegram channel.',all:'All news',more:'Read more',source:'Source: official Telegram channel',empty:'No photo posts marked @chdpial were found yet.',telegram:'Open in Telegram'}
};

export async function TelegramNews({locale,compact=false}:{locale:Locale;compact?:boolean}) {
  const posts=await getPosts();
  const t=labels[locale];
  const shown=compact?posts.slice(0,4):posts;
  return <section className="section home-news">
    <div className="container">
      <div className="sectionhead">
        <div><h2>{t.heading}</h2><p className="sub">{t.lead}</p></div>
        <Link className="news-all-link" href={`/${locale}/news`}>{t.all} →</Link>
      </div>
      {shown.length===0
        ? <div className="card"><p>{t.empty}</p><p style={{marginTop:10}}><a href="https://t.me/chdpial" target="_blank" rel="noreferrer">@chdpial →</a></p></div>
        : <div className="telegram-news-grid">{shown.map(post=><article className="telegram-post-card" key={post.id}>
          <a href={post.url} target="_blank" rel="noreferrer" className="telegram-post-image-link" aria-label={post.title}>
            <img className="telegram-post-image" src={post.image} alt={post.title} loading="lazy" referrerPolicy="no-referrer"/>
          </a>
          <div className="telegram-post-content">
            <p className="telegram-post-date">{post.date?new Date(post.date).toLocaleDateString(locale==='uz'?'uz-UZ':locale==='ru'?'ru-RU':'en-GB',{day:'2-digit',month:'2-digit',year:'numeric'}):''}</p>
            <h3>{post.title}</h3>
            <p className="telegram-post-excerpt">{post.text.length>210?post.text.slice(0,210).trim()+'…':post.text}</p>
            <details className="telegram-post-details">
              <summary>{t.more}</summary>
              <div className="telegram-post-full">
                <img className="telegram-post-detail-image" src={post.image} alt={post.title} referrerPolicy="no-referrer"/>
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
