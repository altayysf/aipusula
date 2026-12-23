import { tools, type ToolCategory } from "./tools";
import {expanded} from "./expanded-tools";
import editorOverrides from "./editor-overrides.json";
import logoSources from "./logo-sources.json";
import registry from "./source-registry.json";
import status from "./source-status.json";
export type CatalogCategory=ToolCategory|"research"|"automation"|"marketing";
export type Lang = "tr" | "en";
export const categories: {id: CatalogCategory; tr:string; en:string; icon:string; keywords:string}[] = [
 {id:"text",tr:"Yazı & Sohbet",en:"Writing & chat",icon:"✎",keywords:"metin makale özet email eposta akademik tez çeviri translate writing essay text chat"},
 {id:"image",tr:"Görsel & Tasarım",en:"Image & design",icon:"◈",keywords:"fotoğraf resim logo tasarım ürün photo picture image drawing design"},
 {id:"video",tr:"Video",en:"Video",icon:"▷",keywords:"reels film animasyon video montaj edit"},
 {id:"audio",tr:"Ses & Müzik",en:"Audio & music",icon:"♫",keywords:"ses müzik konuşma transkript podcast audio voice music speech"},
 {id:"code",tr:"Yazılım & Kod",en:"Coding",icon:"⌘",keywords:"programlama yazılım kod web kodlama developer programming software code"},
 {id:"productivity",tr:"Üretkenlik",en:"Productivity",icon:"✦",keywords:"belge pdf plan not document slides sunum productivity"},
 {id:"research",tr:"Akademik Araştırma",en:"Academic research",icon:"⌕",keywords:"tez literatür makale akademik bilimsel atıf thesis literature academic paper citation"},
 {id:"automation",tr:"Ajanlar & Otomasyon",en:"Agents & automation",icon:"⚡",keywords:"iş akışı ajan otomasyon entegrasyon workflow agent automation integration"},
 {id:"marketing",tr:"Pazarlama & E-ticaret",en:"Marketing & commerce",icon:"↗",keywords:"pazarlama e-ticaret reklam sosyal medya marketing ecommerce ads commerce"}
];
export const categoryLabel=(id:CatalogCategory,lang:Lang)=>categories.find(c=>c.id===id)?.[lang]??id;
// Historical directory records — no active pricing or verified claims are imported from the old articles.
const summaries:Record<string,[string,string]>={
 chatgpt:["Sohbet, içerik, araştırma, belge ve kodlama çalışmaları.","Chat, content, research, documents and coding."],
 claude:["Anthropic’in genel amaçlı yapay zekâ asistanı; yazı, analiz ve kodlama desteği.","Anthropic’s general AI assistant for writing, analysis and coding."],
 "claude-code":["Kod tabanını inceler, dosyaları düzenler ve komut çalıştırır. Terminal ve IDE ile kullanılabilir.","Coding agent that understands repositories, edits files and runs commands in a terminal or IDE."],
 "google-gemini":["Google'ın yapay zekâ asistanı.","Google's AI assistant."],
 midjourney:["Görsel üretimi ve yaratıcı tasarım.","Image generation and creative design."],
 "dall-e":["OpenAI’nin 2023’te tanıttığı metinden görsel üretim modeli.","Text-to-image model introduced by OpenAI in 2023."],
 "stable-diffusion":["Görsel üretimi için model ailesi.","Image generation model family."],
 "leonardo-ai":["Görsel üretimi ve tasarım.","Image generation and design."],
 "adobe-firefly":["Görsel, video ve ses üretimi için Adobe yaratıcı stüdyosu.","Adobe creative studio for image, video and audio generation."],
 runway:["Video, görsel ve ses üretimi; yaratıcı düzenleme araçları.","Video, image and audio creation and editing."],
 capcut:["Video düzenleme.","Video editing."],
 veed:["Video düzenleme.","Video editing."],
 pika:["Video, görsel ve ses üretimi için yaratıcı platform.","Creative platform for video, image and audio generation."],
 "luma-dream-machine":["Video ve görsel üretimi.","Video and image generation."],
 elevenlabs:["Ses üretimi ve sesli ajanlar.","Voice generation and voice agents."],
 descript:["Ses ve video düzenleme.","Audio and video editing."],
 whisper:["Konuşma tanıma modeli.","Speech recognition model."],
 perplexity:["Yapay zekâ destekli araştırma.","AI-assisted research."],
 "notion-ai":["Not ve çalışma alanı desteği.","Workspace and note assistance."],
 grammarly:["Yazım ve dil desteği.","Writing and language assistance."],
 quillbot:["Metin düzenleme ve yeniden ifade etme.","Text editing and paraphrasing."],
 jasper:["Pazarlama içerikleri için yapay zekâ.","AI for marketing content."],
 copilot:["Kod yazma, hata giderme ve pull request inceleme ajanı.","Coding agent for writing, fixing and reviewing code."],
 cursor:["Yapay zekâ destekli kod editörü.","AI-assisted code editor."],
 replit:["Uygulama tasarlama, geliştirme ve yayımlama ortamı.","Environment to design, build and publish apps."],
 canva:["Görsel tasarım ve içerik oluşturma.","Visual design and content creation."],
 "murf-ai":["Metinden sese ve konuşmadan metne araçlar.","Text-to-speech and speech-to-text tools."],
 "yandex-ai":["Sohbet, web araması, görsel ve video üretimi.","Chat, web search, image and video creation."]
};

type SourceStatus={url:string;checkedAt:string;state:"reachable"|"changed"|"unavailable";lastSuccessAt:string|null};
const statuses=status as unknown as Record<string,SourceStatus>;
const sources=registry as Record<string,string>;
const overrides=editorOverrides as Record<string,{summaryTR:string;summaryEN:string;reviewedAt:string;sourceUrl:string}>;
const approvedIcons=logoSources as Record<string,{path:string;sourcePage:string;assetUrl:string;kind:string;checkedAt:string}>;
// Editorial review of the linked official product descriptions on 23 Dec 2026.
// This date applies only to the broad purpose/category, not pricing, plans or languages.
const reviewed=new Set(["chatgpt","claude","claude-code","google-gemini","dall-e","stable-diffusion","leonardo-ai","adobe-firefly","runway","capcut","veed","pika","luma-dream-machine","elevenlabs","descript","whisper","notion-ai","grammarly","jasper","copilot","cursor","replit","canva","murf-ai","yandex-ai"]);
const extra:Record<string,CatalogCategory[]>={chatgpt:["code","productivity"],claude:["code","productivity"],"google-gemini":["productivity"],"adobe-firefly":["video","audio"],runway:["image","audio"],pika:["image","audio"],"luma-dream-machine":["image"],descript:["video"],"yandex-ai":["image","video","productivity"],"notion-ai":["text"],perplexity:["research"],jasper:["marketing"],canva:["image","video","marketing"]};
const legacy=tools.map(({slug,name,website,category,logo})=>({slug,name,website,category,logo}));
const rows:{slug:string;name:string;website:string;category:CatalogCategory;logo?:string}[]=[...legacy,{slug:"claude-code",name:"Claude Code",website:"https://claude.com/product/claude-code",category:"code" as ToolCategory,logo:"/logos/claude.png"},...expanded.map(t=>({slug:t.slug,name:t.name,website:t.website,category:t.category,logo:undefined}))];
const expansionBySlug=Object.fromEntries(expanded.map(t=>[t.slug,t]));
const pricing:Record<string,{kind:string;tr:string;en:string}> = {
 lovable:{kind:"freemium",tr:"Sınırlı ücretsiz geliştirme kredileri ve ücretli planlar; yayımlama koşullarını kontrol et",en:"Limited free build credits and paid plans; check deployment terms"},
 v0:{kind:"freemium",tr:"Ücretsiz plan ve ücretli planlar; barındırma koşulları ayrıca kontrol edilmeli",en:"Free and paid plans; check hosting terms separately"},
 bolt:{kind:"freemium",tr:"Ücretsiz plan ve ücretli planlar; kullanım ve yayımlama limitleri geçerli",en:"Free and paid plans; usage and deployment limits apply"},
 replit:{kind:"trial",tr:"Uygun yeni hesaplar için Core denemesi; ücretsiz kalıcı plan kapsamı doğrulanmadı",en:"Core trial for eligible new accounts; permanent free-plan scope not verified"},
 photoroom:{kind:"trial",tr:"Ücretli planlar ve ücretsiz deneme; ücretsiz kalıcı kapsam doğrulanmadı",en:"Paid plans and free trial; permanent free scope not verified"},
 "semantic-scholar":{kind:"free",tr:"Resmî kaynakta ücretsiz akademik arama aracı olarak tanımlanıyor",en:"Described as a free scholarly research tool on the official site"},
 elicit:{kind:"freemium",tr:"Sınırlı ücretsiz Basic plan ve ücretli abonelikler",en:"Limited free Basic plan and paid subscriptions"},
 n8n:{kind:"trial",tr:"Bulut denemesi ve ücretli planlar; self-hosted Community Edition da mevcut",en:"Cloud trial and paid plans; self-hosted Community Edition also available"},
 researchrabbit:{kind:"freemium",tr:"Ücretsiz plan ve ücretli ResearchRabbit+ aboneliği",en:"Free plan and paid ResearchRabbit+ subscription"},
 zapier:{kind:"freemium",tr:"Sınırlı ücretsiz plan ve ücretli abonelikler",en:"Limited free plan and paid subscriptions"},
 chatgpt:{kind:"freemium",tr:"Ücretsiz plan ve ücretli abonelikler",en:"Free plan and paid subscriptions"},
 claude:{kind:"freemium",tr:"Ücretsiz plan ve ücretli abonelikler",en:"Free plan and paid subscriptions"},
 "claude-code":{kind:"paid",tr:"Claude ücretli planlarına dahil; kullanım limitleri geçerli",en:"Included in paid Claude plans; usage limits apply"},
 copilot:{kind:"freemium",tr:"Sınırlı ücretsiz plan ve ücretli abonelikler",en:"Limited free plan and paid subscriptions"},
 elevenlabs:{kind:"freemium",tr:"Ücretsiz plan ve ücretli abonelikler",en:"Free plan and paid subscriptions"},
 "notion-ai":{kind:"trial",tr:"Belirli planlarda AI denemesi; kapsam pakete göre değişir",en:"AI trial on selected plans; availability depends on plan"},
 "yandex-ai":{kind:"free",tr:"Resmî Türkiye sayfasında ücretsiz olarak sunuluyor",en:"Advertised as free on official Türkiye site"}
};
const knownPricing=(slug:string)=>statuses[slug+":pricing"]?.state==="reachable"?pricing[slug]:undefined;
export const catalog=rows.map(t=>({
 ...t,logo:approvedIcons[t.slug]?.path,logoSource:approvedIcons[t.slug]??null,name:t.slug==="copilot"?"GitHub Copilot":t.name,categories:[t.category,...(extra[t.slug]??[]),...(expansionBySlug[t.slug]?.extra??[])].filter((v,i,a)=>a.indexOf(v)===i),
 summaryTR:(overrides[t.slug]?.sourceUrl===sources[t.slug]?overrides[t.slug]?.summaryTR:undefined)||expansionBySlug[t.slug]?.tr||summaries[t.slug]?.[0]||categoryLabel(t.category,"tr"),summaryEN:(overrides[t.slug]?.sourceUrl===sources[t.slug]?overrides[t.slug]?.summaryEN:undefined)||expansionBySlug[t.slug]?.en||summaries[t.slug]?.[1]||categoryLabel(t.category,"en"),
 reviewedAt:(overrides[t.slug]?.sourceUrl===sources[t.slug]?overrides[t.slug]?.reviewedAt:undefined)??((reviewed.has(t.slug)||!!expansionBySlug[t.slug])?"2026-12-23":null),sourceUrl:sources[t.slug]??t.website,
 sourceStatus:statuses[t.slug]??null,
 pricingTR:knownPricing(t.slug)?.tr??null,
 pricingEN:knownPricing(t.slug)?.en??null,
 pricingKind:knownPricing(t.slug)?.kind??"unknown",
 pricingUrl:sources[t.slug+":pricing"]??null,
 pricingCheckedAt:knownPricing(t.slug)?"2026-12-23":null,
 languageTR:t.slug==="yandex-ai"?"Türkçe (resmî Türkiye sayfası)":null,
 languageEN:t.slug==="yandex-ai"?"Turkish (official Türkiye page)":null,
 legacyModel:t.slug==="dall-e"
}));
export type CatalogTool=typeof catalog[number];
export const summary=(t:CatalogTool,lang:Lang)=>lang==="tr"?t.summaryTR:t.summaryEN;
export const officialValue=(value:string|null,lang:Lang)=>value??(lang==="tr"?"Doğrulama bekliyor":"Pending verification");
export const sourceLabel=(t:CatalogTool,lang:Lang)=>t.sourceStatus?.state==="unavailable"?(lang==="tr"?"Kaynağa erişilemedi":"Source unavailable"):t.sourceStatus?.state==="changed"?(lang==="tr"?"Kaynak değişmiş olabilir":"Source may have changed"):t.reviewedAt?(lang==="tr"?"Genel bilgiler incelendi":"Overview reviewed"):(lang==="tr"?"İnceleme bekliyor":"Review pending");
