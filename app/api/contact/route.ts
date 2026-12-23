import {NextResponse} from "next/server";
import {Resend} from "resend";
const topics={email:"İletişim",bug:"Bilgi düzeltme",tool:"Yeni araç önerisi",offer:"İş birliği",web:"Web sitesi talebi"} as const;
// Best-effort per-instance throttling. Vercel firewall limits are still recommended.
const limits=new Map<string,{count:number,expires:number}>();
function allow(key:string){
 const now=Date.now();
 for(const [k,v] of limits)if(v.expires<=now)limits.delete(k);
 const v=limits.get(key);
 if(v){if(v.count>=5)return false;v.count++;return true}
 if(limits.size>=5000)return false;
 limits.set(key,{count:1,expires:now+15*60*1000});return true;
}
const fail=(status:number)=>NextResponse.json({ok:false,error:"Request could not be processed"},{status});
export async function POST(req:Request){
 try{
 const origin=req.headers.get("origin");
 if(origin){try{if(new URL(origin).host!==req.headers.get("host"))return fail(403)}catch{return fail(403)}}
 if(req.headers.get("sec-fetch-site")==="cross-site")return fail(403);
 if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return fail(415);
 if(Number(req.headers.get("content-length")||0)>20000)return fail(413);
 if(!allow(process.env.VERCEL==="1"?(req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown"):"local"))return fail(429);
 const reader=req.body?.getReader();if(!reader)return fail(400);
 const decoder=new TextDecoder();let length=0,raw="";
 for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>20000){await reader.cancel();return fail(413)}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();
 const b=JSON.parse(raw);if(!b||typeof b!=="object")return fail(400);
 const str=(k:string,max:number)=>typeof b[k]==="string"?b[k].trim().slice(0,max):"";
 if(str("website",500))return fail(400);
 const type=str("type",30);if(!Object.prototype.hasOwnProperty.call(topics,type))return fail(400);
 const name=str("name",100),email=str("email",254),message=str("message",5000),toolName=str("toolName",120),toolUrl=str("toolUrl",500);
 if(!name||!message||!/^\S+@\S+\.\S+$/.test(email)||/[\r\n]/.test(email))return fail(400);
 if(type==="tool"){if(!toolName||!toolUrl)return fail(400);try{if(!["http:","https:"].includes(new URL(toolUrl).protocol))return fail(400)}catch{return fail(400)}}
 const key=process.env.RESEND_API_KEY;if(!key)return fail(503);
 const text=[ "Tür: "+type,"Ad: "+name,"E-posta: "+email,toolName&&"Araç: "+toolName,toolUrl&&"Bağlantı: "+toolUrl,str("pageUrl",500)&&"Sayfa: "+str("pageUrl",500),str("company",120)&&"Şirket: "+str("company",120),"","Mesaj:",message].filter(Boolean).join("\n");
 const resend=new Resend(key);const {error}=await resend.emails.send({from:"AI Pusula <info@aipusula.com>",to:[process.env.CONTACT_TO||"info@aipusula.com"],replyTo:email,subject:"AI Pusula | "+topics[type as keyof typeof topics],text});
 if(error)return fail(502);return NextResponse.json({ok:true});
 }catch{return fail(400)}
}
