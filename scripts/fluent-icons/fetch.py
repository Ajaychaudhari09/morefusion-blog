"""Download the exact licensed upstream artworks enumerated in manifest.json."""
from pathlib import Path
import json, urllib.request, urllib.parse, concurrent.futures
base=Path(__file__).resolve().parent
m=json.loads((base/'manifest.json').read_text())
tmp=Path('/tmp/mf-fluent'); (tmp/'raw').mkdir(parents=True,exist_ok=True)
(tmp/'mapping.json').write_text(json.dumps(m))
def fetch(entry):
    url='https://raw.githubusercontent.com/microsoft/fluentui-emoji/'+m['revision']+'/'+urllib.parse.quote(entry['path'],safe='/')
    (tmp/'raw'/(entry['key']+'.png')).write_bytes(urllib.request.urlopen(url,timeout=30).read())
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:list(pool.map(fetch,m['icons']))
