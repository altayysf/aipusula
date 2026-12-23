import rows from "@/data/guides.json";
import {posts, type BlogLang} from "@/data/posts";
import {getLocalizedBlogSlug} from "./blog-slugs";
export const revision="2026-12-23";
export const guides=rows.map(g=>{
 const old=posts.find(p=>p.slug===g.slug);
 if(g.enSlug==="old"&&!old)throw Error("Missing article: "+g.slug);
 const enSlug=old?getLocalizedBlogSlug(old,"en"):g.enSlug;
 return {...g,enSlug,updated:!!old,date:old?.dateISO??revision,
 paths:{tr:"/tr/blog/"+g.slug,en:"/en/blog/"+enSlug}};
});
export const archived=posts.filter(p=>!guides.some(g=>g.slug===p.slug));
export function findGuide(slug:string,lang:BlogLang){return guides.find(g=>g.slug===slug||(lang==="en"&&g.enSlug===slug))}
