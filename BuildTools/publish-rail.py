"""Refresh one or more web editions from their standalone HTML builds.
Example after building inside DistantRail/v7.0
    python BuildTools/publish-rail.py v7.0
"""
from pathlib import Path
import base64,hashlib,sys,re,json
root=Path(__file__).resolve().parents[1]
site=root/'docs/games/distant-rail'
media=site/'media'
media.mkdir(parents=True,exist_ok=True)
for name in sys.argv[1:] or ['v7.0']:
 if name not in ['v5.0','v6.0','v7.0']:raise ValueError('Unknown published edition')
 orig=root/'DistantRail'/name
 html=next(orig.glob('The-Distant-Rail*.html'))
 raw=html.read_bytes()
 pack=site/('' if name=='v7.0' else name)
 pack.mkdir(parents=True,exist_ok=True)
 def asset(m):
  data=m.group()
  try:b=base64.b64decode(data,validate=True)
  except Exception:return data
  if base64.b64encode(b)!=data:return data
  key=hashlib.sha256(b).hexdigest()
  x=media/(key+'.bin')
  if not x.exists():x.write_bytes(b)
  return b'~RAIL['+key.encode()+b']~'
 markup=re.sub(rb'[A-Za-z0-9+/=]{4096,}',asset,raw)
 (pack/'game.bin').write_bytes(markup)
 (pack/'index.html').write_text((root/'BuildTools'/'rail-loader.html').read_text('utf8').replace('MEDIA_ROOT','./media/' if name=='v7.0' else '../media/').replace('VERSION',name),encoding='utf8')
 meta={'version':name,'name':html.name,'sha256':hashlib.sha256(raw).hexdigest()}
 (pack/'edition.json').write_text(json.dumps(meta,indent=2),encoding='utf8')
 verify=re.sub(rb'~RAIL\[([a-f0-9]{64})\]~',lambda m:base64.b64encode((media/(m.group(1).decode()+'.bin')).read_bytes()),markup)
 assert raw==verify
 print(name, len(markup),len(raw),meta['sha256'][:10])
