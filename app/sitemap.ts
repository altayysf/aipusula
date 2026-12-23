import {guides} from "@/lib/guides";
import type {MetadataRoute} from "next";
import {catalog,categories} from "@/data/catalog";
import {categoryPath} from "@/lib/category-paths";
import {SITE} from "@/lib/site-seo";
export default function sitemap():MetadataRoute.Sitemap {
 const pairs=[...guides.map(g=>[g.paths.tr,g.paths.en]),["/tr","/en"],["/tr/asistan","/en/assistant"],["/tr/compare","/en/compare"],["/tr/blog","/en/blog"],["/tr/hakkimizda","/en/about"],["/tr/iletisim","/en/contact"],["/tr/gizlilik-politikasi","/en/privacy-policy"],...categories.map(c=>[categoryPath(c.id,"tr"),categoryPath(c.id,"en")]),...catalog.filter(t=>t.reviewedAt).map(t=>["/tr/"+t.slug,"/en/"+t.slug])];
 return pairs.flatMap(([tr,en])=>[tr,en].map(path=>({url:SITE+path,alternates:{languages:{tr:SITE+tr,en:SITE+en}}})));
}
