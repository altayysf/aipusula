"""Collect first-party website icons for review. Run with Python 3 and curl.
No public logo aggregator; asset must be linked by the official site or /favicon.ico.
Candidates are kept outside the public directory until approved.
"""
import concurrent.futures as cf, json, re, subprocess, sys, tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
ROOT=Path(__file__).resolve().parents[1]
REGISTRY=json.loads((ROOT/'data/source-registry.json').read_text(encoding='utf-8'))
# Product pages rather than help-center domains when known.
OVERRIDES={
 'chatgpt':'https://chatgpt.com/overview/','claude':'https://claude.com/','claude-code':'https://claude.com/product/claude-code',
 'notebooklm':'https://notebooklm.google.com/','google-gemini':'https://gemini.google.com/',
 'dall-e':'https://openai.com/index/dall-e-3/','whisper':'https://openai.com/research/whisper',
 'stable-diffusion':'https://stability.ai/', 'copilot':'https://github.com/features/copilot',
 'leonardo-ai':'https://leonardo.ai/','quillbot':'https://quillbot.com/','midjourney':'https://www.midjourney.com/',
 'perplexity':'https://www.perplexity.ai/','make':'https://www.make.com/en','lovable':'https://lovable.dev/',
 'canva':'https://www.canva.com/about/','replit':'https://replit.com/','cursor':'https://cursor.com/',
 'gamma':'https://gamma.app/','fathom':'https://fathom.video/','relume':'https://www.relume.io/',
 'notion-ai':'https://www.notion.com/product/ai','runway':'https://runway.com/',
}
# only exact known brand pages; skip unknown third party redirects
ALIASES=[{'chat.openai.com','chatgpt.com'},{'notebooklm.google.com','notebooklm.google','gemini.google.com'},{'docs.leonardo.ai','leonardo.ai'},{'notion.so','notion.com'},{'runwayml.com','runway.com'}]
def host(u):return (urlsplit(u).hostname or '').removeprefix('www.')
def same(a,b):
 return host(a)==host(b) or any({host(a),host(b)}<=x for x in ALIASES)
class Links(HTMLParser):
 def __init__(self):super().__init__();self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);rel=(a.get('rel') or '').lower();href=a.get('href') or ''
  if tag=='link' and href and ('icon' in rel or 'apple-touch-icon' in rel) and 'mask-icon' not in rel:
   sizes=(a.get('sizes') or '').lower()
   score=80 if 'apple-touch-icon' in rel else 60
   if 'any' in sizes or '.svg' in href.split('?')[0]:score=100
   vals=re.findall(r'(\d+)x\d+',sizes)
   if vals:score+=min(40,int(max(vals,key=int))//5)
   self.links.append((score,href))
def get(url,limit=3000000):
 if urlsplit(url).scheme!='https':raise ValueError('not HTTPS')
 with tempfile.TemporaryDirectory() as tmp:
  p=Path(tmp)/'download'
  r=subprocess.run(['curl','-LsS','--max-time','10','--connect-timeout','5','--max-filesize',str(limit),'--max-redirs','4','--proto','=https','--proto-redir','=https','-A','Mozilla/5.0','-o',str(p),'-w','%{http_code} %{url_effective}',url],capture_output=True,text=True)
  if r.returncode!=0 or not p.exists():raise ValueError('download failed')
  code,effective=r.stdout.strip().split(' ',1)
  if not 200<=int(code)<300:raise ValueError('HTTP '+code)
  return p.read_bytes(),effective
def type_of(b):
 if b.startswith(b'\x89PNG\r\n\x1a\n'):return 'png'
 if b[:4]==b'\x00\x00\x01\x00':return 'ico'
 if b[:3]==b'\xff\xd8\xff':return 'jpg'
 if b[:4]==b'RIFF' and b[8:12]==b'WEBP':return 'webp'
 if b[:6] in (b'GIF87a',b'GIF89a'):return 'gif'
 if b'<svg' in b[:512].lower() and b'<html' not in b[:512].lower():return 'svg'
 return None
OUT=ROOT.parent/'icon-candidates';OUT.mkdir(exist_ok=True)
def fetch_one(item):
 slug,page=item; candidates=[];base=page
 try:
  raw,actual=get(page,8000000)
  if not same(page,actual):return slug,{'page':page,'state':'redirect-mismatch','destination':actual}
  base=actual;p=Links();p.feed(raw.decode('utf-8','replace'));candidates=[urljoin(base,h) for _,h in sorted(p.links,reverse=True)]
 except Exception:pass
 candidates.append(urljoin(base,'/favicon.ico'))
 for url in list(dict.fromkeys(candidates))[:5]:
  try:
   b,asset=get(url,2000000);typ=type_of(b)
   if not typ:continue
   f=OUT/(slug+'.'+typ);f.write_bytes(b)
   return slug,{'page':page,'resolvedPage':base,'asset':asset,'declaredUrl':url,'state':'candidate','file':str(f.name),'kind':'official-site-icon'}
  except Exception:continue
 return slug,{'page':page,'state':'unavailable'}
urls={k:OVERRIDES.get(k,u) for k,u in REGISTRY.items() if ':' not in k}
if '--alternatives' in sys.argv:
 urls.update({'chatgpt':'https://openai.com/','picsart':'https://docs.picsart.io/','make':'https://help.make.com/','notebooklm':'https://notebook.google.com/','midjourney':'https://docs.midjourney.com/','leonardo-ai':'https://docs.leonardo.ai/','replit':'https://docs.replit.com/','quillbot':'https://help.quillbot.com/','bardeen':'https://www.bardeen.ai/','activepieces':'https://www.activepieces.com/','pipedream':'https://pipedream.com/','dify':'https://dify.ai/','langflow':'https://www.langflow.org/','botpress':'https://botpress.com/','voiceflow':'https://www.voiceflow.com/'})
if len(sys.argv)>1:urls={k:v for k,v in urls.items() if k in sys.argv[1:]}
with cf.ThreadPoolExecutor(max_workers=12) as pool:
 results={}
 for k,v in pool.map(fetch_one,urls.items()):
  results[k]=v;print(k,v['state'],flush=True)
manifest=OUT/'candidates.json'
if manifest.exists() and len(sys.argv)>1:
 previous=json.loads(manifest.read_text(encoding='utf-8'));previous.update({k:v for k,v in results.items() if v['state']=='candidate' or k not in previous});results=previous
manifest.write_text(json.dumps(results,indent=2),encoding='utf-8')
