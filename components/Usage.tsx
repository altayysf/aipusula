"use client";
import {useEffect} from "react";
import {track} from "@vercel/analytics";
const enabled=process.env.NEXT_PUBLIC_ENABLE_ANALYTICS==="true"&&process.env.NEXT_PUBLIC_ENABLE_EVENTS==="true";
export function recordSearch(lang:string,origin:"home"|"assistant"|"example"){
 if(enabled)try{track("assistant_submit",{lang,origin})}catch{/* analytics must not block search */}
}
export function Usage({lang}:{lang:string}){
 useEffect(()=>{
  if(!enabled)return;
  function click(e:MouseEvent){
   if(!e.isTrusted||!(e.target instanceof Element))return;
   const a=e.target.closest("a");
   if(!a||a.protocol!=="https:"||a.origin===location.origin)return;
   try{track("tool_outbound",{lang,domain:a.hostname,kind:a.relList.contains("sponsored")?"partner":a.classList.contains("ap-primary")||a.classList.contains("ap-secondary")?"product":"source"})}catch{/* leave navigation alone */}
  }
  document.addEventListener("click",click,true);
  return ()=>document.removeEventListener("click",click,true);
 },[lang]);
 return null;
}
