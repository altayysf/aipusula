import type {Metadata} from "next";
import type {Lang} from "@/data/catalog";
export const SITE="https://www.aipusula.com";
export function siteMetadata(lang:Lang):Metadata {
 const tr=lang==="tr";
 return {
 metadataBase:new URL(SITE),title:{default:"AIPusula",template:"%s | AIPusula"},
 description:tr?"Resmî kaynaklara dayalı yapay zekâ araç rehberi. Yazılım, tasarım, araştırma ve otomasyon araçlarını keşfet.":"An AI tool directory based on official sources. Explore coding, design, research and automation tools.",
 icons:{icon:"/brand-favicon.png"},
 verification:{google:"kerYjltAUZJCdlpZtBoDEmCzuFLn8vF8mTZ435wm3Zg"},
 openGraph:{siteName:"AIPusula",type:"website",locale:tr?"tr_TR":"en_US",images:[{url:"/og.png",width:1200,height:630,alt:"AIPusula"}]},
 twitter:{card:"summary_large_image",images:["/og.png"]},
 };
}
export function pageMetadata(lang:Lang,title:string,description:string,trPath:string,enPath:string):Metadata{
 const path=lang==="tr"?trPath:enPath;
 return {title,description,alternates:{canonical:path,languages:{tr:trPath,en:enPath,"x-default":trPath}},openGraph:{siteName:"AIPusula",type:"website",locale:lang==="tr"?"tr_TR":"en_US",title,description,url:path,images:[{url:"/og.png",width:1200,height:630,alt:"AIPusula"}]},twitter:{card:"summary_large_image",title,description,images:["/og.png"]}};
}
export const jsonLd=(data:unknown)=>JSON.stringify(data).replace(/</g,"\\u003c");
