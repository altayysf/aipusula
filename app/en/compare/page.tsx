import {pageMetadata} from "@/lib/site-seo";
import Compare from "@/components/Compare";
import {catalog} from "@/data/catalog";
export const metadata=pageMetadata("en","Compare AI tools","Compare up to three tools by use cases, sources and documented pricing types.","/tr/compare","/en/compare");
export default async function Page({searchParams}:{searchParams:Promise<{tools?:string|string[]}>}){const p=await searchParams;const raw=typeof p.tools==="string"?p.tools:"";const initial=[...new Set(raw.split(",").filter(s=>catalog.some(t=>t.slug===s)))].slice(0,3);return <Compare lang="en" initial={initial}/>}
