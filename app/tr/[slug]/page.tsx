import {pageMetadata} from "@/lib/site-seo";
import {notFound} from "next/navigation";
import {catalog,summary} from "@/data/catalog";
import ToolDetail from "@/components/ToolDetail";
export function generateStaticParams(){return catalog.slice(0,12).map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const t=catalog.find(t=>t.slug===slug); if(!t)return {};return {...pageMetadata("tr",slug==="stable-diffusion"?"Stable Diffusion nedir? Örneklerle görsel komutu hazırla":t.name,slug==="stable-diffusion"?"Konu, tarz, ışık ve kadraj seçerek Stable Diffusion için görsel komutu oluştur. Örnek metni düzenle, kopyala ve kendi uygulamanda dene.":summary(t,"tr"),"/tr/"+slug,"/en/"+slug),...(t.reviewedAt?{}:{robots:{index:false,follow:true}})}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=catalog.find(t=>t.slug===slug);if(!t)return notFound();return <ToolDetail tool={t} lang="tr"/>}
