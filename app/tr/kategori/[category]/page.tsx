import {notFound} from "next/navigation";
import CategoryPage from "@/components/CategoryPage";
import {categories,categoryLabel} from "@/data/catalog";
import {categoryId,categoryPath} from "@/lib/category-paths";
import {pageMetadata} from "@/lib/site-seo";
const lang="tr" as const;
export function generateStaticParams(){return categories.map(c=>({category:categoryPath(c.id,lang).split("/").pop()!}))}
export async function generateMetadata({params}:{params:Promise<{category:string}>}){const id=categoryId((await params).category,lang);if(!id)return {};const label=categoryLabel(id,lang),tr=String(lang)==="tr";return pageMetadata(lang,tr?label+" için yapay zekâ araçları":label+" AI tools",tr?label+" alanındaki yapay zekâ araçlarını ve resmî kaynaklarını keşfet.":"Discover AI tools and official sources for "+label+".",categoryPath(id,"tr"),categoryPath(id,"en"))}
export default async function Page({params}:{params:Promise<{category:string}>}){const id=categoryId((await params).category,lang);if(!id)return notFound();return <CategoryPage id={id} lang={lang}/>}
