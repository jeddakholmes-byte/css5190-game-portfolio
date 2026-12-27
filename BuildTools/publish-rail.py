"""Refresh one or more web editions from their standalone HTML builds.
Example after building inside DistantRail/v7.1
    python BuildTools/publish-rail.py v7.1
"""
from pathlib import Path
import base64,hashlib,sys,re,json,subprocess
root=Path(__file__).resolve().parents[1]
site=root/'docs/games/distant-rail'
media=site/'media'
media.mkdir(parents=True,exist_ok=True)
# Sparse checkouts can omit unchanged media. Verify the actual Git blob ID
# before reusing it, and write new media normally so it can be staged.
skipped={}
if (root/'.git').exists():
 rows=subprocess.check_output(['git','ls-files','-t','-s','--','docs/games/distant-rail/media'],cwd=root,text=True)
 for row in rows.splitlines():
  if row.startswith('S '):
   meta,filename=row.split('\t',1)
   skipped[Path(filename).stem]=meta.split()[2]
for name in sys.argv[1:] or ['v7.1']:
 if name not in ['v6.0','v7.0','v7.1']:raise ValueError('Unknown published edition')
 orig=root/'DistantRail'/name
 html=orig/('The-Distant-Rail-'+name.upper()+'.html') if name=='v7.1' else next(orig.glob('The-Distant-Rail*.html'))
 edition='v7.1.1' if name=='v7.1' else name
 reused={}
 raw=html.read_bytes()
 pack=site/('' if name=='v7.1' else name)
 pack.mkdir(parents=True,exist_ok=True)
 def asset(m):
  data=m.group()
  try:b=base64.b64decode(data,validate=True)
  except Exception:return data
  if base64.b64encode(b)!=data:return data
  key=hashlib.sha256(b).hexdigest()
  x=media/(key+'.bin')
  if not x.exists():
   if key in skipped:
    if hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()!=skipped[key]:
     raise ValueError('Git media mismatch '+key)
    reused[key]=data
   else:x.write_bytes(b)
  return b'~RAIL['+key.encode()+b']~'
 markup=re.sub(rb'[A-Za-z0-9+/=]{4096,}',asset,raw)
 (pack/'game.bin').write_bytes(markup)
 (pack/'index.html').write_text((root/'BuildTools'/'rail-loader.html').read_text('utf8').replace('MEDIA_ROOT','./media/' if name=='v7.1' else '../media/').replace('edition=VERSION','edition='+hashlib.sha256(raw).hexdigest()[:16]).replace('VERSION',edition),encoding='utf8')
 meta={'version':edition,'name':html.name,'sha256':hashlib.sha256(raw).hexdigest()}
 (pack/'edition.json').write_text(json.dumps(meta,indent=2),encoding='utf8')
 verify=re.sub(rb'~RAIL\[([a-f0-9]{64})\]~',lambda m:reused.get(m.group(1).decode()) or base64.b64encode((media/(m.group(1).decode()+'.bin')).read_bytes()),markup)
 assert raw==verify
 print(name, len(markup),len(raw),meta['sha256'][:10])
