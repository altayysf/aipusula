const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),fs=require('node:fs');
const base='http://127.0.0.1:3103';
assert.ok(fs.existsSync('.next/BUILD_ID'),'Run npm run build first');
const child=spawn(process.execPath,[require.resolve('next/dist/bin/next'),'start','--hostname','127.0.0.1','--port','3103'],{stdio:'inherit',env:{...process.env,RESEND_API_KEY:''}});
async function main(){
 for(let i=0;i<80;i++){try{await fetch(base+'/tr');break}catch{await new Promise(r=>setTimeout(r,250))}}
 const get=async(path,lang)=>{const r=await fetch(base+path);assert.equal(r.status,200,path);assert.equal(r.headers.get('x-content-type-options'),'nosniff');const h=await r.text();if(lang)assert.match(h,new RegExp('<html[^>]+lang="'+lang+'"'),path);return h};
 const root=await fetch(base+'/',{redirect:'manual'});assert.equal(root.status,307);assert.equal(root.headers.get('location'),'/tr');
 const tr=await get('/tr','tr'),en=await get('/en','en');
 assert.ok(tr.includes('/tr/kategori/yazilim-kod'));assert.ok(en.includes('/en/category/code'));
 for(const [html,contact,lang] of [[tr,'/tr/iletisim','tr'],[en,'/en/contact','en']]){
  const partners=lang==='tr'?'/tr/isbirligi':'/en/partners';
  assert.ok(!html.includes(partners)&&!html.includes('ap-sponsor-card'));
  assert.ok(html.includes('ap-shortcuts')&&html.includes('/'+lang+'/stable-diffusion'));
  const sd=await get('/'+lang+'/stable-diffusion',lang);
  assert.ok(sd.includes('ap-image-prompt')&&!sd.includes('noindex'));
  assert.ok((await get(partners,lang)).includes('name="toolUrl"'));
  assert.ok(!(await get(contact+'?type=offer&slot=home',lang)).includes('name="slot"'));
 }
 const cat=await get('/tr/kategori/yazilim-kod','tr');assert.ok(cat.includes('Claude Code'));assert.ok(cat.includes('application/ld+json'));assert.ok(cat.includes('https://www.aipusula.com/en/category/code'));
 await get('/en/category/research','en');await get('/tr/claude-code','tr');await get('/en/claude-code','en');
 await get('/tr/asistan','tr');await get('/en/assistant','en');await get('/tr/compare?tools=chatgpt,claude','tr');await get('/tr/isbirligi','tr');await get('/en/partners','en');
 const archive=await get('/tr/blog/poe-ai-nedir-poe-nasil-kullanilir-rehberi','tr');assert.ok(!archive.includes('noindex'));
 const xml=await get('/sitemap.xml');assert.ok(xml.includes('/tr/kategori/yazilim-kod'));assert.ok(xml.includes('/en/category/research'));assert.ok(xml.includes('/blog/poe-ai'));
 await get('/robots.txt');
 const paths=Array.from(xml.matchAll(/<loc>https:\/\/www\.aipusula\.com(\/(?:en|tr)\/blog\/[^<]+)<\/loc>/g),m=>m[1]);
 assert.ok(!xml.includes('/tr/isbirligi')&&!xml.includes('/en/partners')&&xml.includes('/tr/stable-diffusion'));
 const articles=require('../data/guides.json');
 assert.equal(new Set(paths).size,62);assert.equal(new Set(articles.map(g=>g.cover)).size,31);
 assert.equal(articles.filter(g=>g.enSlug!=='old').length,5);
 assert.ok(paths.includes('/en/blog/best-ai-tools-of-2026-top-25-artificial-intelligence-tools-for-work-study-and-daily-life'));
 assert.ok(paths.includes('/en/blog/one-person-company-with-ai-agents-5-autonomous-money-making-systems-in-2026'));
 for(const lang of ['tr','en']){
  const index=await get('/'+lang+'/blog',lang);
  for(const path of paths.filter(p=>p.startsWith('/'+lang+'/'))){
   assert.ok(index.includes(path),path);
   const html=await get(path,lang);
   assert.ok(!html.includes('noindex'),path);
   assert.ok(html.includes('rel="canonical" href="https://www.aipusula.com'+path+'"'),path);
   for(const marker of ['read-map','read-table','read-faq','id="exercise"','id="sources"','<details','id="guide-top"'])assert.ok(html.includes(marker),path+" "+marker);
   for(const [,anchor] of html.matchAll(/href="#([a-z0-9-]+)"/g))assert.ok(html.includes('id="'+anchor+'"'),path+" "+anchor);
   assert.ok(html.includes('BlogPosting')&&html.includes('ap-sample')&&html.includes('ap-citation'),path);
   const links=Array.from(html.matchAll(/<a [^>]*href="(\/[^"]+)"/g),m=>m[1]);
   assert.ok(links.some(x=>x.startsWith(lang==='tr'?'/en/blog/':'/tr/blog/')),path);
  }
 }
 for(const g of articles){
  const html=await get('/tr/blog/'+g.slug,'tr');
  assert.ok(html.includes(g.tr.title),g.slug);
  assert.ok(html.includes(g.cover));const cover=await fetch(base+g.cover);assert.equal(cover.status,200);assert.equal(cover.headers.get('content-type'),'image/webp');await cover.arrayBuffer();
  for(const id of g.tools){assert.ok(html.includes('href="/tr/'+id+'"'),id);assert.ok(require('../data/source-registry.json')[id]?.startsWith('https://'),id)}
  if(g.enSlug==='old'){
   const r=await fetch(base+'/en/blog/'+g.slug,{redirect:'manual'});
   assert.equal(r.status,308);
   assert.ok(paths.includes(new URL(r.headers.get('location'),base).pathname))
  }
 }
 console.log(paths.length+' bilingual article pages passed, including existing URLs and alternate-language redirects.');
 const missing=await fetch(base+'/tr/definitely-nonexistent-tool');assert.equal(missing.status,404);
 const post=async(body,headers={})=>fetch(base+'/api/contact',{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
 assert.equal((await post({},{origin:'https://unrelated.example'})).status,403);
 assert.equal((await post({website:'spam'})).status,400);
 assert.equal((await post({type:'email',name:'Test',email:'test@example.com',message:'Test only'})).status,503);
 console.log('Release HTTP, locale, SEO, routing and contact safety checks passed.');
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>child.kill());
