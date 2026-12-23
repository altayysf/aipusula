// Run on a trusted machine; source URLs are maintained in source-registry.json.
// A page check never asserts that a product feature or price has been verified.
import fs from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createHash} from 'node:crypto';
const exec=promisify(execFile);
const root=new URL('../',import.meta.url);
const read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const registry=await read('data/source-registry.json');
const prior=await read('data/source-status.json').catch(()=>({}));
const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const attr=(s,k)=>s.match(new RegExp('\\b'+k+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')','i'))?.slice(1).find(v=>v!==undefined)||'';
async function check([slug,url]){
 const last=prior[slug]?.url===url?prior[slug]:undefined;
 const checkedAt=new Date().toISOString();
 try{
  const {stdout}=await exec(process.platform==='win32'?'curl.exe':'curl',['-LsS','--connect-timeout','10','--max-time','25','--max-filesize','8000000','--max-redirs','5','--proto','=https','--proto-redir','=https','-w','\n%{http_code} %{url_effective}',url],{maxBuffer:10_000_000,windowsHide:true});
  const n=stdout.lastIndexOf('\n'),body=stdout.slice(0,n),[code,effective]=stdout.slice(n+1).split(" "),http=Number(code);
  const title=plain(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').slice(0,300);
  const meta=Array.from(body.matchAll(/<meta\b[^>]*>/gi)).map(m=>m[0]).find(m=>attr(m,'name').toLowerCase()==='description');
  const description=plain(meta?attr(meta,'content'):'').slice(0,1000);
  const headings=Array.from(body.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)).map(m=>plain(m[1])).filter(Boolean).slice(0,25);
  const allowedHost=(u)=>new URL(u).hostname.replace(/^www\./,'');
  const sameHost=allowedHost(effective)===allowedHost(url)||([allowedHost(url),allowedHost(effective)].sort().join('|')==='runway.com|runwayml.com')||([allowedHost(url),allowedHost(effective)].sort().join('|')==='notion.com|notion.so');
  const usable=sameHost&&http>=200&&http<300&&!!(title||description)&&!/just a moment|access denied|attention required|unsupported client|captcha|verify you are human/i.test(title+' '+description);
  if(!usable)return [slug,{url,checkedAt,http,state:'unavailable',lastSuccessAt:last?.lastSuccessAt??null,signature:last?.signature??null,baseline:last?.baseline??null}];
  const visible=plain(body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' '));
  const priceEvidence=slug.endsWith(':pricing')?Array.from(visible.matchAll(/(?:\$|€|£|₺)\s*[0-9]+(?:[.,][0-9]+)?|\b(?:free plan|free tier|free trial|paid plans|usage limits)\b/gi)).map(m=>visible.slice(Math.max(0,m.index-45),m.index+m[0].length+45)).slice(0,100):[];
  const signature=createHash('sha256').update(JSON.stringify([title,description,headings,priceEvidence])).digest('hex');
  const baseline=last?.baseline??signature;
  return [slug,{url,checkedAt,http,state:signature===baseline?'reachable':'changed',lastSuccessAt:checkedAt,signature,baseline,title,description,headings,priceEvidence}];
 }catch{return [slug,{url,checkedAt,state:'unavailable',lastSuccessAt:last?.lastSuccessAt??null,signature:last?.signature??null,baseline:last?.baseline??null}];}
}
const onlyNew=process.argv.includes("--new");
const entries=Object.entries(registry).filter(([k,u])=>!onlyNew||prior[k]?.url!==u),result=onlyNew?{...prior}:{};
for(let i=0;i<entries.length;i+=5){for(const [slug,status] of await Promise.all(entries.slice(i,i+5).map(check))){result[slug]=status;console.log(slug,status.state)}}
const path=new URL('data/source-status.json',root);
await fs.writeFile(new URL('data/source-status.tmp',root),JSON.stringify(result,null,2)+'\n');
await fs.rename(new URL('data/source-status.tmp',root),path);
console.log('Source report updated. Review changes before updating claims.');
