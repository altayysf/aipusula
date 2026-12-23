import GuidePage,{articleMeta} from "@/components/GuidePage";
import {guides} from "@/lib/guides";
const lang="tr" as const;
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return guides.map(g=>({slug:g.paths[lang].split("/").pop()!}))}
export async function generateMetadata({params}:Props){return articleMeta((await params).slug,lang)}
export default async function Article({params}:Props){return <GuidePage lang={lang} slug={(await params).slug}/>}
