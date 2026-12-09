#!/usr/bin/env python3
"""Create a signed design/lesson update. Publish both JSON files to pocket-updates on main.

Default bundles contain every text asset. Existing artwork stays bundled in the APK.
Use --include-media when changing artwork so the update carries those files too.
Never publish the signing directory or private key.
"""
import argparse,base64,hashlib,json
from pathlib import Path
from cryptography.hazmat.primitives.serialization import pkcs12,Encoding,PublicFormat
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
root=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--revision',type=int,required=True);p.add_argument('--min-native',type=int,default=6);p.add_argument('--include-media',action='store_true');a=p.parse_args()
password=(root/'signing/password.txt').read_bytes().strip();key,cert,_=pkcs12.load_key_and_certificates((root/'signing/pocket-aces.jks').read_bytes(),password)
public=key.public_key().public_bytes(Encoding.DER,PublicFormat.SubjectPublicKeyInfo)
(root/'android/update-public.txt').write_text(base64.b64encode(public).decode()+'\n')
files={}
for name in json.loads((root/'scripts/app-assets.json').read_text()):
 if name=='sw.js':continue
 if not a.include_media and Path(name).suffix in ['.png','.jpg']:continue
 files[name]=base64.b64encode((root/name).read_bytes()).decode()
body=json.dumps({'schema':1,'revision':a.revision,'files':files},separators=(',',':')).encode()
if len(body)>5*1024*1024:raise SystemExit('Bundle exceeds the native download limit')
sha=hashlib.sha256(body).hexdigest();filename=f'content-{a.revision}.json'
payload=f'1\n{a.revision}\n{a.min_native}\n{len(body)}\n{sha}\n{filename}'.encode()
signature=base64.b64encode(key.sign(payload,padding.PKCS1v15(),hashes.SHA256())).decode()
manifest={'schema':1,'revision':a.revision,'minNative':a.min_native,'bytes':len(body),'sha256':sha,'file':filename,'signature':signature}
out=root/'pocket-updates';out.mkdir(exist_ok=True);(out/filename).write_bytes(body);(out/'update.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'revision':a.revision,'files':len(files),'bytes':len(body),'sha256':sha}))
