import type {CatalogCategory,Lang} from "@/data/catalog";
export const categorySlugs:Record<CatalogCategory,string>={text:"yazi-sohbet",image:"gorsel-tasarim",video:"video",audio:"ses-muzik",code:"yazilim-kod",productivity:"uretkenlik",research:"akademik-arastirma",automation:"ajanlar-otomasyon",marketing:"pazarlama-e-ticaret"};
export function categoryPath(id:CatalogCategory,lang:Lang){return lang==="tr"?"/tr/kategori/"+categorySlugs[id]:"/en/category/"+id}
export function categoryId(slug:string,lang:Lang):CatalogCategory|undefined{return (Object.keys(categorySlugs) as CatalogCategory[]).find(id=>(lang==="tr"?categorySlugs[id]:id)===slug)}
