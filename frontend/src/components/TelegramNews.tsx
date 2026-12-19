import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

type Post = { id:number; title_uz:string; title_ru?:string|null; title_en?:string|null; content_uz:string; content_ru?:string|null; content_en?:string|null; cover_url?:string|null; published_at?:string|null };
const labels = {
 uz:{heading:'So‘nggi yangiliklar',lead:'Litsey hayotidagi rasmiy yangiliklar va xabarlar.',all:'Barcha yangiliklar',more:'Batafsil',empty:'Hozircha yangiliklar joylashtirilmagan. Yangi xabarlar tez orada e’lon qilinadi.'},
 ru:{heading:'Последние новости',lead:'Официальные новости и события из жизни лицея.',all:'Все новости',more:'Подробнее',empty:'Пока новости не опубликованы. Новые сообщения появятся здесь позже.'},
 en:{heading:'Latest news',lead:'Official news and updates from the lyceum.',all:'All news',more:'Read more',empty:'No news has been published yet. New updates will appear here soon.'}
};
export async function TelegramNews({locale,compact=false}:{locale:Locale;compact?:boolean}) {
 const t=labels[locale]; const api=process.env.NEXT_PUBLIC_API_URL; let posts:Post[]=[];
 if(api){try{const response=await fetch(`${api.replace(/\/$/,'')}/api/v1/public/news?limit=${compact?4:50}`,{cache:'no-store'});if(response.ok)posts=await response.json();}catch{posts=[];}}
 const titleFor=(p:Post)=>locale==='ru'?(p.title_ru||p.title_uz):locale==='en'?(p.title_en||p.title_uz):p.title_uz;
 const contentFor=(p:Post)=>locale==='ru'?(p.content_ru||p.content_uz):locale==='en'?(p.content_en||p.content_uz):p.content_uz;
 return <section className="section home-news"><div className="container"><div className="sectionhead"><div><h2>{t.heading}</h2><p className="sub">{t.lead}</p></div><Link className="news-all-link" href={`/${locale}/news`}>{t.all} →</Link></div>
 {posts.length===0?<div className="card"><p>{t.empty}</p></div>:<div className="telegram-news-grid">{posts.map(post=><article className="telegram-post-card" key={post.id}>
 {post.cover_url?<div className="telegram-post-image-link"><img className="telegram-post-image" src={post.cover_url} alt={titleFor(post)} loading="lazy"/></div>:<div className="telegram-post-image-link news-image-placeholder"><span>CHDPU</span></div>}
 <div className="telegram-post-content"><p className="telegram-post-date">{post.published_at?new Date(post.published_at).toLocaleDateString(locale==='uz'?'uz-UZ':locale==='ru'?'ru-RU':'en-GB'):''}</p><h3>{titleFor(post)}</h3><p className="telegram-post-excerpt">{contentFor(post).slice(0,180)}{contentFor(post).length>180?'…':''}</p><details className="telegram-post-details"><summary>{t.more}</summary><div className="telegram-post-full">{post.cover_url?<img className="telegram-post-detail-image" src={post.cover_url} alt={titleFor(post)}/>:null}<p>{contentFor(post)}</p></div></details></div>
 </article>)}</div>}</div></section>;
}
