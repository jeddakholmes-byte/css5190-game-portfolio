"""Run python DistantRail/restore.py v7.0 to reconstruct an exact standalone build."""
import sys,base64,json,hashlib,re
from pathlib import Path
version=sys.argv[1] if len(sys.argv)>1 else 'v7.0'
if not re.fullmatch(r'v\d+(\.\d+)?',version):raise ValueError('Use v7.0, v6.0 or another published edition')
src=Path(__file__).resolve().parents[1]/'docs/games/distant-rail'
folder=src if version=='v7.0' else src/version
meta=json.loads((folder/'edition.json').read_text('utf8'))
data=re.sub(rb'~RAIL\[([a-f0-9]{64})\]~',lambda m:base64.b64encode((src/'media'/(m.group(1).decode()+'.bin')).read_bytes()),(folder/'game.bin').read_bytes())
if hashlib.sha256(data).hexdigest()!=meta['sha256']:raise ValueError('Edition checksum failed')
out=Path(meta['name']).name
with open(out,'xb') as f:f.write(data)
print(out)
