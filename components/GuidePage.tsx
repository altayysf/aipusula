import Link from "next/link";
import {notFound,permanentRedirect} from "next/navigation";
import {Fragment} from "react";
import {catalog,type Lang} from "@/data/catalog";
import {getLocalizedBlogSlug,getBlogPostByLocalizedSlug} from "@/lib/blog-slugs";
import {findGuide,guides,archived,revision} from "@/lib/guides";
import {SITE,pageMetadata,jsonLd} from "@/lib/site-seo";
import Navbar from "./Navbar";
import {CopyExample} from "./CopyExample";
const previous=(slug:string,lang:Lang)=>getBlogPostByLocalizedSlug(slug,lang)??archived.find(p=>p.slug===slug);
export function articleMeta(slug:string,lang:Lang){
 const g=findGuide(slug,lang);
 if(!g){const old=previous(slug,lang);return {robots:{index:false,follow:true},title:old?(lang==="tr"?old.titleTR:old.titleEN):"AIPusula"}}
 const meta=pageMetadata(lang,g[lang].title,g[lang].lead,g.paths.tr,g.paths.en);
 return {...meta,openGraph:{...meta.openGraph,type:"article" as const,images:[{url:g.cover,width:604,height:294,alt:g[lang].title}],publishedTime:g.date,modifiedTime:revision},twitter:{card:"summary_large_image" as const,title:g[lang].title,description:g[lang].lead,images:[g.cover]}};
}
export default function GuidePage({slug,lang}:{slug:string;lang:Lang}){
 const tr=lang==="tr",base="/"+lang,home=base+"/blog",g=findGuide(slug,lang);
 const back=<Link className="ap-breadcrumb" href={home}>← {tr?"Tüm rehberler":"All guides"}</Link>;
 if(!g){
  const p=previous(slug,lang);if(!p)return notFound();
  const canonical=getLocalizedBlogSlug(p,lang);if(slug!==canonical)permanentRedirect(home+"/"+canonical);
  return <><Navbar lang={lang}/><main className="ap-wrap ap-page">{back}<article className="ap-panel"><h1>{tr?p.titleTR:p.titleEN}</h1><p>{tr?"Bu arşiv yazısı güncellik incelemesini bekliyor.":"This archived article is awaiting review."}</p></article></main></>
 }
 if(g.paths[lang]!==home+"/"+slug)permanentRedirect(g.paths[lang]);
 const a=g[lang],tools=g.tools.flatMap(id=>catalog.filter(t=>t.slug===id));
 const related=guides.filter(x=>x!==g).sort((x,y)=>y.tools.filter(t=>g.tools.includes(t)).length-x.tools.filter(t=>g.tools.includes(t)).length).slice(0,2);
 const headings=a.sections.map(([h],i)=>["part-"+(i+1),h]);
 const chartAt=g.slug==="yapay-zeka-nedir"?4:0;
 const chartTitle=tr?"Bir bakışta":"At a glance";
 const faq=tr?"Sık sorulan sorular":"Frequently asked questions";
 const sourceTitle=tr?"Kaynaklar ve araçlar":"Sources and tools";
 const contents=[...headings.slice(0,chartAt+1),["overview",chartTitle],...headings.slice(chartAt+1),["exercise",a.label],["faq",faq],["sources",sourceTitle]];
 const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:a.title,description:a.lead,citation:g.references.map(r=>r[1]),inLanguage:lang,datePublished:g.date,dateModified:revision,mainEntityOfPage:SITE+g.paths[lang],author:{"@type":"Organization",name:"AIPusula",url:SITE},image:SITE+g.cover};
 return <><Navbar lang={lang} alternate={g.paths[tr?"en":"tr"]}/><main className="ap-wrap ap-page ap-article">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>{back}
 <article id="guide-top"><h1>{a.title}</h1><p className="ap-lead">{a.lead}</p>
 <img className="story-hero" src={g.cover} width={604} height={294} alt=""/><div className="ap-byline">AIPusula · {g.updated?(tr?"Güncellendi":"Updated"):(tr?"Yayımlandı":"Published")} <time dateTime={revision}>{tr?"23 Aralık 2026":"23 December 2026"}</time> · {a.minutes} {tr?"dk okuma":"min read"}</div>
 <nav className="read-map" aria-label={tr?"İçindekiler":"Contents"}>
 <h2>{tr?"İçindekiler":"Contents"}</h2><ol>{contents.map(([id,label])=><li key={id}><a href={"#"+id}>{label}</a></li>)}</ol></nav>
 {a.sections.map(([title,body],i)=><Fragment key={title}>
 <section id={headings[i][0]}><h2>{title}</h2>{body.split("\n\n").map((p,j)=><p key={j}>{p}</p>)}</section>
 {i===chartAt&&<section id="overview"><h2>{chartTitle}</h2>
 <div className="read-table" tabIndex={0} role="region" aria-label={chartTitle}>
 <table><thead><tr>{a.table[0].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead><tbody>{a.table.slice(1).map(([k,v,c])=><tr key={k}><th scope="row">{k}</th><td>{v}</td><td>{c}</td></tr>)}</tbody></table></div></section>}
 </Fragment>)}
 <section id="exercise" className="ap-sample"><h2>{a.label}</h2><p>{a.example}</p><CopyExample text={a.example} lang={lang}/></section>
 <section id="faq" className="read-faq"><h2>{faq}</h2>{a.faq.map(([q,b])=><details key={q}><summary>{q}</summary><p>{b}</p></details>)}</section>
 <section id="sources"><h2>{sourceTitle}</h2>
 {g.references.map(([name,url])=><a className="ap-next-guide" key={url} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}
 <p className="ap-muted">{tr?"Özellikler ve kotalar hesaba göre değişebilir. Güncel koşullar için sağlayıcının sayfasını incele.":"Features and quotas can vary by account. Check the provider’s current terms."}</p>
 {g.slug.startsWith("poe-")&&<a className="ap-next-guide" href="https://poe.com/" target="_blank" rel="noopener noreferrer">Poe · {tr?"Kaynak kontrol edilemedi":"Source unavailable during review"} ↗</a>}
 {tools.map(t=><div key={t.slug} className="ap-citation"><Link href={base+"/"+t.slug}>{t.logo&&<img width={24} height={24} alt="" loading="lazy" src={t.logo}/>}{t.name}</Link>
 <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer">{t.sourceStatus?.state==="unavailable"?(tr?"Kaynak kontrol edilemedi":"Source unavailable"):(tr?"Resmî kaynak":"Official source")} ↗</a>
 {t.pricingUrl&&<a href={t.pricingUrl} target="_blank" rel="noopener noreferrer">{tr?"Planlar":"Plans"} ↗</a>}</div>)}
 {tools.length>1&&tools.length<=3&&<Link className="ap-primary" href={base+"/compare?tools="+tools.map(t=>t.slug).join(",")}>{tr?"Araçları karşılaştır":"Compare tools"}</Link>}</section><a className="ap-next-guide" href="#guide-top">↑ {tr?"Başa dön":"Back to top"}</a></article>
 <section><h2>{tr?"İlgili rehberler":"Related guides"}</h2>{related.map(x=><Link className="ap-next-guide" key={x.slug} href={x.paths[lang]}>{x[lang].title} →</Link>)}</section>
 </main></>
}
