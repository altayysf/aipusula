// Local-only editorial workspace, never deployed as a public Next.js route.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'..'),DATA=path.join(ROOT,'data'),PORT=3210,HOST='127.0.0.1:'+PORT,ORIGIN='http://'+HOST,TOKEN=crypto.randomBytes(24).toString('hex');
const load=(file)=>file==='admin-drafts.json'&&!fs.existsSync(path.join(DATA,file))?[]:JSON.parse(fs.readFileSync(path.join(DATA,file),'utf8'));
function save(file,obj){const target=path.join(DATA,file),tmp=target+'.tmp';fs.writeFileSync(tmp,JSON.stringify(obj,null,2)+'\n',{encoding:'utf8',mode:0o600});fs.renameSync(tmp,target)}
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'ap-admin-'));
let catalog;
try{
 execFileSync(process.execPath,[require.resolve('typescript/bin/tsc'),'--module','commonjs','--moduleResolution','node','--target','es2022','--esModuleInterop','--resolveJsonModule','--skipLibCheck','--outDir',temp,'data/catalog.ts'],{cwd:ROOT,stdio:'inherit'});
 catalog=require(path.join(temp,'catalog.js')).catalog;
}catch(e){console.error('Katalog yüklenemedi. Önce npm ci çalıştırın.',e.message);process.exit(1)}
finally{fs.rmSync(temp,{recursive:true,force:true})}
const bySlug=new Map(catalog.map(t=>[t.slug,t]));
const html=fs.readFileSync(path.join(__dirname,'admin.html'));
const reply=(res,status,o)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(o))};
const text=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
function httpsURL(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&!!u.hostname}catch{return false}}
async function body(req){let chunks=[],n=0;for await(const chunk of req){n+=chunk.length;if(n>50000)throw Error('İstek çok büyük');chunks.push(chunk)}return JSON.parse(Buffer.concat(chunks).toString('utf8'))}
function authed(req){const h=req.headers['x-admin-token'];return typeof h==='string'&&h.length===TOKEN.length&&crypto.timingSafeEqual(Buffer.from(h),Buffer.from(TOKEN))}
const server=http.createServer(async(req,res)=>{
 try{
  if(req.headers.host!==HOST)return reply(res,403,{error:'Yalnızca yerel erişim.'});
  const route=new URL(req.url,ORIGIN).pathname;
  if(req.method==='GET'&&route==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});return res.end(html)}
  if(!authed(req))return reply(res,401,{error:'Yerel oturum anahtarı gerekli.'});
  if(req.method==='GET'&&route==='/api/state'){const overrides=load('editor-overrides.json'),drafts=load('admin-drafts.json'),report=load('source-status.json');return reply(res,200,{catalog:catalog.map(t=>({...t,sourceStatus:report[t.slug]??null,...(overrides[t.slug]||{})})),drafts})}
  if(req.method!=='POST'||req.headers.origin!==ORIGIN)return reply(res,403,{error:'Geçersiz istek.'});
  const b=await body(req);
  if(route==='/api/edit'){const t=bySlug.get(b.slug),tr=text(b.summaryTR,700),en=text(b.summaryEN,700),report=load('source-status.json'),source=report[b.slug];if(!t||!tr||!en||b.confirmed!==true||source?.url!==t.sourceUrl||!['reachable','changed'].includes(source?.state)||!source.signature)return reply(res,400,{error:'Resmî kaynak erişilebilir olmalı, iki dil açıklaması ve manuel doğrulama gerekli.'});const v=load('editor-overrides.json');v[t.slug]={summaryTR:tr,summaryEN:en,reviewedAt:new Date().toISOString().slice(0,10),sourceUrl:t.sourceUrl};save('editor-overrides.json',v);if(source.state==='changed'){source.baseline=source.signature;source.state='reachable';save('source-status.json',report)}return reply(res,200,{ok:true})}
  if(route==='/api/draft'){const name=text(b.name,100),website=text(b.website,500),notes=text(b.notes,2000);if(!name||!httpsURL(website))return reply(res,400,{error:'Araç adı ve geçerli HTTPS adresi gerekli.'});const drafts=load('admin-drafts.json');drafts.unshift({id:crypto.randomUUID(),name,website,notes,createdAt:new Date().toISOString()});save('admin-drafts.json',drafts);return reply(res,200,{ok:true})}
  if(route==='/api/delete-draft'){const drafts=load('admin-drafts.json');save('admin-drafts.json',drafts.filter(d=>d.id!==b.id));return reply(res,200,{ok:true})}
  return reply(res,404,{error:'İşlem bulunamadı.'})
 }catch(e){return reply(res,400,{error:'İşlem tamamlanamadı: '+e.message})}
});
server.listen(PORT,'127.0.0.1',()=>console.log('\nAIPusula yerel içerik paneli hazır:\n'+ORIGIN+'/#'+TOKEN+'\nAdresi tarayıcıda aç. Dış ağdan erişilemez.\n'));
