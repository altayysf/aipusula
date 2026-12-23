import {pageMetadata} from "@/lib/site-seo";
import {notFound} from "next/navigation";
import {catalog,summary} from "@/data/catalog";
import ToolDetail from "@/components/ToolDetail";
export function generateStaticParams(){return catalog.slice(0,12).map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const t=catalog.find(t=>t.slug===slug); if(!t)return {};return {...pageMetadata("en",slug==="stable-diffusion"?"Stable Diffusion prompt builder and examples":t.name,slug==="stable-diffusion"?"Build a Stable Diffusion prompt by choosing a subject, style, lighting and framing. Copy it to your image app and compare results.":summary(t,"en"),"/tr/"+slug,"/en/"+slug),...(t.reviewedAt?{}:{robots:{index:false,follow:true}})}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=catalog.find(t=>t.slug===slug);if(!t)return notFound();return <ToolDetail tool={t} lang="en"/>}
