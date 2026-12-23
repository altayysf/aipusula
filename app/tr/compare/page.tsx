import {pageMetadata} from "@/lib/site-seo";
import Compare from "@/components/Compare";
import {catalog} from "@/data/catalog";
export const metadata=pageMetadata("tr","Yapay zekâ araçlarını karşılaştır","Üç araca kadar kullanım alanlarını, kaynakları ve belgelenmiş fiyat türlerini karşılaştır.","/tr/compare","/en/compare");
export default async function Page({searchParams}:{searchParams:Promise<{tools?:string|string[]}>}){const p=await searchParams;const raw=typeof p.tools==="string"?p.tools:"";const initial=[...new Set(raw.split(",").filter(s=>catalog.some(t=>t.slug===s)))].slice(0,3);return <Compare lang="tr" initial={initial}/>}
