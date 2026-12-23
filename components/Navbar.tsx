"use client";
import {useState,useEffect} from "react";
import Link from "next/link";
import type { Lang } from "@/data/catalog";
export default function Navbar({lang,alternate}:{lang:Lang;alternate?:string}){
 const tr=lang==="tr", base="/"+lang;
 const [dark,setDark]=useState(false); useEffect(()=>{const v=localStorage.getItem("ap-theme")==="dark";setDark(v);document.documentElement.dataset.theme=v?"dark":"light"},[]);function toggle(){const v=!dark;setDark(v);document.documentElement.dataset.theme=v?"dark":"light";localStorage.setItem("ap-theme",v?"dark":"light")}
 return <header className="ap-header"><div className="ap-nav ap-wrap"><Link className="ap-brand" href={base} aria-label="AIPusula"><img className="ap-brand-icon" src="/brand-mark.png" alt=""/><span>ai<span>pusula</span></span></Link><nav aria-label={tr?"Ana menü":"Main navigation"}><Link href={base}>{tr?"Keşfet":"Discover"}</Link><Link href={base+(tr?"/asistan":"/assistant")}>{tr?"Pusula Asistanı":"Assistant"}</Link><Link href={base+"/compare"}>{tr?"Karşılaştır":"Compare"}</Link><Link href={base+"/blog"}>{tr?"Rehberler":"Guides"}</Link><Link href={base+(tr?"/hakkimizda":"/about")}>{tr?"Hakkımızda":"About"}</Link></nav><div className="ap-nav-right"><button className="ap-language" onClick={toggle} aria-label={tr?"Temayı değiştir":"Toggle theme"}>{dark?"☀":"☾"}</button><Link className="ap-language" href={alternate??(tr?"/en":"/tr")}>{tr?"EN":"TR"}</Link><Link className="ap-primary" href={base+(tr?"/iletisim":"/contact")}>{tr?"＋ Araç ekle":"＋ Submit tool"}</Link></div></div></header>
}
