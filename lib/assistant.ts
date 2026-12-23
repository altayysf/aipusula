import {type CatalogTool, type Lang} from "../data/catalog";
export const normalize=(s:string)=>s.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/ı/g,"i").replace(/[^a-z0-9]+/g," ").trim();
type Intent={id:string;tr:string;en:string;words:string[];tools:string[]};
export const intents:Intent[]=[
{id:"academic-writing",tr:"Akademik yazım ve dil düzeltme",en:"Academic writing and language editing",words:["akademik dil","akademik yazi","grammar","proofreading","dilbilgisi","academic writing","tez duzelt"],tools:["paperpal","writefull","trinka","grammarly"]},
{id:"academic",tr:"Akademik kaynak ve literatür araştırması",en:"Academic literature and source research",words:["tez","literatur","akademik","makale","bilimsel","citation","thesis","literature","academic","paper","scientific","systematic review","atıf","atif"],tools:["elicit","consensus","scite","researchrabbit","notebooklm","semantic-scholar","connected-papers","litmaps","paperpal"]},
{id:"pdf",tr:"Belgelerden çalışma ve özet çıkarma",en:"Working with documents and summaries",words:["pdf","belge","dokuman","document","ozet","summarize","summary","ders not","ders calis","study notes"],tools:["notebooklm","claude","chatgpt","google-gemini"]},
{id:"code",tr:"Yazılım geliştirme ve kod yardımı",en:"Software development and coding",words:["kod","yazilim","programla","debug","bug","javascript","python","react","coding","developer","software","github","code"],tools:["claude-code","copilot","cursor","codex","replit","claude","chatgpt","deepseek"]},
{id:"website",tr:"Web sitesi ve uygulama oluşturma",en:"Building websites and apps",words:["web sitesi","internet sitesi","web site","website","landing page","uygulama","app building","app development","web tasarim"],tools:["lovable","v0","bolt","replit","claude-code","codex","taskade"]},
{id:"image",tr:"Görsel oluşturma ve tasarım",en:"Image creation and design",words:["gorsel","resim","fotograf","logo","tasarim","poster","afis","image","photo","design","graphic","illustration"],tools:["adobe-firefly","leonardo-ai","canva","ideogram","photoroom","recraft","krea","comfyui","pixlr","picsart"]},
{id:"product",tr:"Ürün fotoğrafı ve e-ticaret görselleri",en:"Product photography and commerce visuals",words:["urun fotograf","urun gorsel","e ticaret","ecommerce","product photo","shopify","amazon","arka plan","background removal"],tools:["photoroom","canva","adobe-firefly","recraft","clipdrop","pixlr","leonardo-ai"]},
{id:"video",tr:"Video üretimi ve düzenleme",en:"Video creation and editing",words:["video","reels","montaj","youtube","animasyon","animation","film","clip","avatar"],tools:["runway","capcut","veed","luma-dream-machine","pika","heygen","synthesia","invideo","opusclip","fliki","pictory"]},
{id:"audio",tr:"Seslendirme ve müzik",en:"Voice and music creation",words:["seslendirme","muzik","sarki","voice","voiceover","music","song","podcast","audio"],tools:["elevenlabs","murf-ai","suno","udio","soundraw","speechify","descript"]},
{id:"transcript",tr:"Toplantı ve konuşma metne dönüştürme",en:"Meeting notes and transcription",words:["transkript","transkripsiyon","sese","sesten","konusmayi","ses kayd","metne","toplanti","meeting","transcript","speech to text"],tools:["whisper","otter","fireflies","krisp","tldv","descript"]},
{id:"writing",tr:"Yazı, e-posta ve metin düzenleme",en:"Writing, email and editing",words:["yazi","metin","mail","email","eposta","blog","icerik","copywriting","writing","edit text","dilekce"],tools:["claude","chatgpt","grammarly","wordtune","google-gemini"]},
{id:"translation",tr:"Çeviri ve yabancı dil",en:"Translation and language",words:["ceviri","tercume","translate","translation","ingilizce","yabanci dil","foreign language"],tools:["deepl","chatgpt","claude","google-gemini"]},
{id:"slides",tr:"Sunum ve görsel anlatım",en:"Presentations and visual storytelling",words:["sunum","slayt","presentation","slides","powerpoint","infografik","infographic","diyagram","diagram"],tools:["beautiful-ai","slidesai","decktopus","canva","napkin","chatgpt"]},
{id:"automation",tr:"İş akışı otomasyonu ve entegrasyon",en:"Workflow automation and integration",words:["otomasyon","automation","workflow","is akis","entegrasyon","integration","ajan","agent","tekrarlayan is","zapier"],tools:["n8n","make","zapier","activepieces","pipedream","dify","langflow","taskade","botpress","voiceflow"]},
{id:"data",tr:"Veri analizi ve raporlama",en:"Data analysis and reporting",words:["veri analiz","excel","tablo","rapor","data analysis","spreadsheet","report"],tools:["rows","chatgpt","claude"]},
{id:"forms",tr:"Form ve anket oluşturma",en:"Forms and surveys",words:["form","anket","survey","questionnaire","form builder"],tools:["typeform"]},
{id:"marketing",tr:"Pazarlama ve sosyal medya içeriği",en:"Marketing and social content",words:["pazarlama","marketing","reklam","sosyal medya","instagram","social media","advertising","kampanya","campaign"],tools:["jasper","canva","photoroom","capcut","adobe-firefly","adcreative","predis","ocoya","buffer","copy-ai","writesonic"]},
{id:"research",tr:"Genel araştırma ve bilgi edinme",en:"General research and information",words:["arastir","research","bilgi","kaynak","search","learn"],tools:["chatgpt","claude","google-gemini","notebooklm"]}
];
const matches=(q:string,w:string)=>{const words=normalize(w);return (" "+q+" ").includes(" "+words+" ")||q.split(" ").some(t=>words.length>=4&&!words.includes(" ")&&t.startsWith(words))};
export function verifiedForRecommendation(t:CatalogTool){return !!t.reviewedAt&&t.sourceStatus?.state==="reachable"&&!t.legacyModel}
export function recommend(query:string, catalog:CatalogTool[], opts:{free:boolean;turkish:boolean}){
 const q=normalize(query);
 const autoFree=/(^| )(ucretsiz|bedava|free)( |$)/.test(q);
 const autoTurkish=/(turkce destek|turkce calis|turkce olan|turkish support|supports turkish)/.test(q);
 const free=opts.free||autoFree,turkish=opts.turkish||autoTurkish;
 const detected=intents.map(x=>({intent:x,hits:x.words.filter(w=>matches(q,w)).length})).filter(x=>x.hits>0).sort((a,b)=>b.hits-a.hits);
 // More specific task takes precedence over general research/writing matches.
 const specific=detected.filter(x=>x.intent.id!=="research"&&x.intent.id!=="writing");
 const active=(specific.length?specific:detected).slice(0,2);
 const items=catalog.filter(t=>verifiedForRecommendation(t)&&(!free||["free","freemium"].includes(t.pricingKind))&&(!turkish||!!t.languageTR)).map(t=>{
   const fits=active.filter(x=>x.intent.tools.includes(t.slug));
   const score=fits.reduce((a,x)=>a+15+x.hits*4+(x.intent.tools.length-x.intent.tools.indexOf(t.slug)),0)+(q&&matches(q,t.name)?30:0);
   return {tool:t,score,intent:fits[0]?.intent};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.tool.name.localeCompare(b.tool.name)).slice(0,5);
 return {items,active:active.map(x=>x.intent),free,turkish,academic:active.some(x=>x.intent.id.startsWith("academic"))};
}
export function intentLabel(intent:Intent|undefined,lang:Lang){return intent?.[lang]??(lang==="tr"?"Araç adına göre eşleşme":"Matched by tool name")}
