import Link from "next/link";
import {notFound,permanentRedirect} from "next/navigation";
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
 const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:a.title,description:a.lead,inLanguage:lang,datePublished:g.date,dateModified:revision,mainEntityOfPage:SITE+g.paths[lang],author:{"@type":"Organization",name:"AIPusula",url:SITE},image:SITE+g.cover};
 return <><Navbar lang={lang} alternate={g.paths[tr?"en":"tr"]}/><main className="ap-wrap ap-page ap-article">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>{back}
 <article><h1>{a.title}</h1><p className="ap-lead">{a.lead}</p>
 <img className="story-hero" src={g.cover} width={604} height={294} alt=""/><div className="ap-byline">AIPusula · {g.updated?(tr?"Güncellendi":"Updated"):(tr?"Yayımlandı":"Published")} <time dateTime={revision}>{tr?"23 Aralık 2026":"23 December 2026"}</time></div>
 {a.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
 <section className="ap-sample"><h2>{a.label}</h2><p>{a.example}</p><CopyExample text={a.example} lang={lang}/></section>
 <section><h2>{tr?"Araçlar ve resmî kaynaklar":"Tools and official sources"}</h2>
 <p className="ap-muted">{tr?"Özellikler ve kotalar hesaba göre değişebilir. Güncel koşullar için sağlayıcının sayfasını incele.":"Features and quotas can vary by account. Check the provider’s current terms."}</p>
 {g.slug.startsWith("poe-")&&<a className="ap-next-guide" href="https://poe.com/" target="_blank" rel="noopener noreferrer">Poe · {tr?"Kaynak kontrol edilemedi":"Source unavailable during review"} ↗</a>}
 {g.slug.startsWith("sora-")&&<a className="ap-next-guide" href="https://openai.com/index/sora/" target="_blank" rel="noopener noreferrer">OpenAI · Sora ↗</a>}
 {g.slug.startsWith("gemini-lyria")&&<a className="ap-next-guide" href="https://deepmind.google/models/lyria/" target="_blank" rel="noopener noreferrer">Google DeepMind · Lyria ↗</a>}
 {g.slug.includes("spotify")&&<a className="ap-next-guide" href="https://loudandclear.byspotify.com/" target="_blank" rel="noopener noreferrer">Spotify · Loud &amp; Clear ↗</a>}
 {tools.map(t=><div key={t.slug} className="ap-citation"><Link href={base+"/"+t.slug}>{t.logo&&<img width={24} height={24} alt="" loading="lazy" src={t.logo}/>}{t.name}</Link>
 <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer">{t.sourceStatus?.state==="unavailable"?(tr?"Kaynak kontrol edilemedi":"Source unavailable"):(tr?"Resmî kaynak":"Official source")} ↗</a>
 {t.pricingUrl&&<a href={t.pricingUrl} target="_blank" rel="noopener noreferrer">{tr?"Planlar":"Plans"} ↗</a>}</div>)}
 {tools.length>1&&tools.length<=3&&<Link className="ap-primary" href={base+"/compare?tools="+tools.map(t=>t.slug).join(",")}>{tr?"Araçları karşılaştır":"Compare tools"}</Link>}</section></article>
 <section><h2>{tr?"İlgili rehberler":"Related guides"}</h2>{related.map(x=><Link className="ap-next-guide" key={x.slug} href={x.paths[lang]}>{x[lang].title} →</Link>)}</section>
 </main></>
}
