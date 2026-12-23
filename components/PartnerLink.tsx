import type {CatalogTool,Lang} from "@/data/catalog";
// Public, editorially approved deep links only. Never put API credentials here.
const partners:Record<string,string>={};
export default function PartnerLink({tool,lang}:{tool:CatalogTool;lang:Lang}){
 const url=partners[tool.slug];if(!url)return null;
 try{const u=new URL(url);if(u.protocol!=="https:"||u.username||u.password||u.hostname!==new URL(tool.website).hostname)return null}catch{return null}
 return <div className="ap-review-note"><p>{lang==="tr"?"Bu bağlantıdan satın alırsan AIPusula komisyon alabilir.":"AIPusula may earn a commission if you purchase through this link."}</p><a href={url} target="_blank" rel="sponsored nofollow noopener noreferrer">{lang==="tr"?"Satış ortaklığı bağlantısı":"Affiliate link"} ↗</a></div>
}
