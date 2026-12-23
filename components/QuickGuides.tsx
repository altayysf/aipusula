import Link from "next/link";
import {guides} from "@/lib/guides";
import type {Lang} from "@/data/catalog";
export default function QuickGuides({lang}:{lang:Lang}){
 const tr=lang==="tr";
 const article=(slug:string)=>guides.find(g=>g.slug===slug)!.paths[lang];
 const items=[
 ["/"+lang+"/stable-diffusion",tr?"Stable Diffusion için komut hazırla":"Build a Stable Diffusion prompt"],
 [article("poe-ai-nedir-poe-nasil-kullanilir-rehberi"),tr?"Poe’da sohbet botlarını karşılaştır":"Compare bots on Poe"],
 [article("en-iyi-ucretsiz-yapay-zeka-araclari-2026"),tr?"Ücretsiz yapay zekâ araçlarını keşfet":"Explore free AI tools"]
 ];
 return <nav className="ap-shortcuts" aria-label={tr?"Uygulamalı rehberler":"Hands-on guides"}>{items.map(([url,label])=><Link href={url} key={url}>{label}<span aria-hidden="true">→</span></Link>)}</nav>
}
