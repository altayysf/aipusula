"use client";
import {useState} from "react";
import {CopyExample} from "./CopyExample";
import type {Lang} from "@/data/catalog";

const styles=[["Ürün fotoğrafı","Product photo"],["Suluboya","Watercolour"],["Kalem çizimi","Pencil sketch"]];
const lights=[["Yumuşak pencere ışığı","Soft window light"],["Gün batımı","Sunset"],["Sert yan ışık","Hard side light"]];
const angles=[["Üstten görünüm","Top view"],["Yakın plan","Close-up"],["Geniş açı","Wide angle"]];
export default function ImagePrompt({lang}:{lang:Lang}){
 const tr=lang==="tr",i=tr?0:1;
 const [subject,setSubject]=useState(tr?"Ahşap masada mavi seramik fincan":"Blue ceramic cup on a wooden table");
 const [choices,setChoices]=useState([0,0,0]);
 const prompt=[subject.trim(),...[styles,lights,angles].map((list,n)=>list[choices[n]][i])].join(", ");
 return <section className="ap-panel ap-image-prompt">
 <h2>{tr?"Stable Diffusion nedir ve nasıl kullanılır?":"What is Stable Diffusion and how do you use it?"}</h2>
 <p>{tr?"Stable Diffusion, metindeki tarife göre görsel üretebilen bir model ailesidir. Kullandığın uygulamada metinden görsel üretimini aç, desteklenen bir Stable Diffusion modeli seç ve aşağıda hazırladığın komutu metin alanına yapıştır.":"Stable Diffusion is a family of models that can generate images from text. Open text-to-image in your chosen app, select a supported Stable Diffusion model and paste the prompt you build below."}</p>
 <h3>{tr?"Görsel komutunu hazırla":"Build your image prompt"}</h3>
 <label>{tr?"Konu ve ortam":"Subject and setting"}<input maxLength={220} value={subject} onChange={e=>setSubject(e.target.value)}/></label>
 <div className="ap-options">{[styles,lights,angles].map((list,n)=><label key={n}>{(tr?["Tarz","Işık","Kadraj"]:["Style","Lighting","Framing"])[n]}<select value={choices[n]} onChange={e=>setChoices(choices.map((v,j)=>j===n?Number(e.target.value):v))}>{list.map((row,j)=><option key={j} value={j}>{row[i]}</option>)}</select></label>)}</div>
 {subject.trim()?<div className="ap-sample"><p>{prompt}</p><CopyExample key={prompt} lang={lang} text={prompt}/></div>:<p>{tr?"Önce bir konu yaz.":"Enter a subject first."}</p>}
 <p>{tr?"İlk denemede sadece ışığı değiştir. Uygulama izin veriyorsa aynı başlangıç değerini (seed) ve kadrajı koru. Fincanın gölgesi ve yüzey dokusu nasıl değişti?":"Try changing only the lighting. Keep the framing and, if available, the seed fixed. Compare the shadows and texture of the cup."}</p>
 <small>{tr?"Bu araç yalnızca komut metni hazırlar. Yazdıkların tarayıcında kalır.":"This tool builds text only. Your input stays in your browser."}</small>
 </section>
}
