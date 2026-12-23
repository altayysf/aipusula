import Link from "next/link";
import {guides} from "@/lib/guides";
import type {Lang} from "@/data/catalog";
export default function GuideHighlights({lang}:{lang:Lang}){
 const tr=lang==="tr";
 return <section className="ap-section"><div className="ap-section-heading"><h2>{tr?"Yeni rehberler":"New guides"}</h2><Link className="ap-secondary" href={"/"+lang+"/blog"}>{tr?"Tüm rehberler":"All guides"} →</Link></div>
 <div className="ap-guides">{guides.slice(0,3).map(g=><Link href={g.paths[lang]} key={g.slug} className="ap-guide ap-reading-card"><img className="story-cover" src={g.cover} alt="" width={604} height={294} loading="lazy"/><small className="ap-muted">{g[lang].minutes} {tr?"dk okuma":"min read"}</small><h3>{g[lang].title}</h3><p>{g[lang].lead}</p><strong>{tr?"Rehberi oku":"Read guide"} →</strong></Link>)}</div></section>
}
