"use client";
import {useState} from "react";
export function CopyExample({text,lang}:{text:string;lang:string}){
 const [status,setStatus]=useState(""),tr=lang==="tr";
 return <div className="ap-copy"><button className="ap-secondary" onClick={async()=>{try{await navigator.clipboard.writeText(text);setStatus(tr?"Kopyalandı":"Copied")}catch{setStatus(tr?"Metni seçip kopyalayabilirsin.":"Select the text to copy it manually.")}}}>{tr?"Metni kopyala":"Copy text"}</button> <span role="status">{status}</span></div>
}
