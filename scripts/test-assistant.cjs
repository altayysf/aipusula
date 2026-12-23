const fs=require('node:fs'), os=require('node:os'), path=require('node:path'), assert=require('node:assert/strict'), {execFileSync}=require('node:child_process');
const dest=fs.mkdtempSync(path.join(os.tmpdir(),'ap-assistant-'));
try{
 execFileSync(process.execPath,[require.resolve('typescript/bin/tsc'),'--module','commonjs','--moduleResolution','node','--target','es2022','--esModuleInterop','--resolveJsonModule','--skipLibCheck','--outDir',dest,'lib/assistant.ts','data/catalog.ts'],{stdio:'inherit'});
 const {recommend}=require(path.join(dest,'lib/assistant.js')), {catalog}=require(path.join(dest,'data/catalog.js'));
 const picks=(q,free=false,turkish=false)=>recommend(q,catalog,{free,turkish});
 const slugs=x=>x.items.map(i=>i.tool.slug);
 assert.ok(slugs(picks('tez yazmak için hangi araçla ilerlemeliyim')).includes('elicit'));
 assert.ok(slugs(picks('academic literature review')).includes('consensus'));
 assert.ok(slugs(picks('ücretsiz tez araştırması',true)).includes('researchrabbit'));
 assert.ok(slugs(picks('ücretsiz tez araştırması',true)).includes('elicit'));
 assert.ok(slugs(picks('web sitesi geliştirmek istiyorum')).includes('lovable'));
 for(const slug of ['lovable','v0','bolt'])assert.ok(slugs(picks('Ücretsiz web sitesi geliştirmek istiyorum')).includes(slug),slug);
 assert.ok(slugs(picks('e-ticaret ürün fotoğrafı')).includes('photoroom'));
 assert.ok(slugs(picks('toplantı ses kaydını metne dönüştürmek')).includes('otter'));
 assert.ok(slugs(picks('kod yazmak')).includes('claude-code'));
 assert.ok(slugs(picks('iş akışı otomasyonu')).includes('n8n'));
 assert.equal(picks('xyz qqq unrelated phrase').items.length,0);
 assert.equal(picks('tez araştırması',false,true).items.length,0);
 assert.ok(picks('ücretsiz tez araştırması').items.every(x=>['free','freemium'].includes(x.tool.pricingKind)));
 assert.ok(picks('tez araştırması').items.every(x=>x.tool.reviewedAt&&x.tool.sourceStatus.state==='reachable'));
 console.log('16 assistant assertions passed; catalog entries:',catalog.length);
}finally{fs.rmSync(dest,{recursive:true,force:true})}
