import QuickGuides from "@/components/QuickGuides";
import GuideHighlights from "@/components/GuideHighlights";
import {jsonLd,SITE,pageMetadata} from "@/lib/site-seo";
import Directory from "@/components/Directory";
export const metadata=pageMetadata("en","AI tools — discover and compare","Discover, filter and compare AI tools based on official sources.","/tr","/en");
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"WebSite",name:"AIPusula",url:SITE,inLanguage:"en"})}}/><Directory shortcuts={<QuickGuides lang="en"/>} lang="en"><GuideHighlights lang="en"/></Directory></>}
