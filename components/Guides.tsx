import Navbar from "./Navbar";
import Link from "next/link";
import {guides} from "@/lib/guides";
import {type Lang} from "@/data/catalog";
export default function Guides({lang}:{lang:Lang}){
 const tr=lang==="tr";
 return <><Navbar lang={lang}/><main className="ap-wrap ap-page ap-reading">
 <h1>{tr?"Yapay zekâ rehberleri":"AI guides"}</h1>
 <p className="ap-lead">{tr?"Bir görev seç, örnek komutu dene ve sonuçları karşılaştır.":"Choose a task, try a prompt and compare the results."}</p>
 {[false,true].map(updated=><section className="ap-collection" key={String(updated)}>
 <h2>{updated?(tr?"Güncellenen rehberler":"Updated guides"):(tr?"Yeni rehberler":"New guides")}</h2>
 <div className="ap-guides">{guides.filter(g=>g.updated===updated).map(g=>
 <Link className="ap-guide ap-reading-card" key={g.slug} href={g.paths[lang]}>
 <img className="story-cover" src={g.cover} width={604} height={294} alt="" loading="lazy"/>
 <small className="ap-muted">{g[lang].minutes} {tr?"dk okuma":"min read"}</small><h3>{g[lang].title}</h3><p>{g[lang].lead}</p><strong>{tr?"Rehberi oku":"Read guide"} →</strong>
 </Link>)}</div></section>)}
</main></>
}