import QuickGuides from "@/components/QuickGuides";
import GuideHighlights from "@/components/GuideHighlights";
import {jsonLd,SITE,pageMetadata} from "@/lib/site-seo";
import Directory from "@/components/Directory";
export const metadata=pageMetadata("tr","Yapay zekâ araçları — Keşfet ve karşılaştır","Resmî kaynaklara dayalı yapay zekâ araçlarını keşfet, filtrele ve karşılaştır.","/tr","/en");
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"WebSite",name:"AIPusula",url:SITE,inLanguage:"tr"})}}/><Directory shortcuts={<QuickGuides lang="tr"/>} lang="tr"><GuideHighlights lang="tr"/></Directory></>}
