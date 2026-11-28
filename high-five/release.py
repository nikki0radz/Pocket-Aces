#!/usr/bin/env python3
"""Create a signed web-content release. Publish only the generated releases/ and update.json."""
import base64, hashlib, json, pathlib, zipfile
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes
ROOT=pathlib.Path(__file__).resolve().parent
REVISION=8
ASSETS=ROOT/'app/src/main/assets'
OUT=ROOT/'release';(OUT/'releases').mkdir(parents=True,exist_ok=True)
bundle=OUT/'releases'/f'clubhouse-{REVISION}.zip'
files=sorted(p.relative_to(ASSETS).as_posix() for p in ASSETS.rglob('*') if p.is_file())
with zipfile.ZipFile(bundle,'w',zipfile.ZIP_DEFLATED) as z:
    for name in files:z.write(ASSETS/name,name)
prefix='https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/high-five/'
manifest={'revision':REVISION,'minNative':4,'nativeVersion':4,'protocol':2,'bundleUrl':prefix+'releases/'+bundle.name,'apkUrl':prefix+'releases/High-Five-0.4.0.apk','sha256':hashlib.sha256(bundle.read_bytes()).hexdigest(),'files':files}
payload=json.dumps(manifest,separators=(',',':'),sort_keys=True).encode()
key,certificate,chain=pkcs12.load_key_and_certificates((ROOT/'signing/key.jks').read_bytes(),(ROOT/'signing/password.txt').read_bytes())
signature=key.sign(payload,padding.PKCS1v15(),hashes.SHA256())
key.public_key().verify(signature,payload,padding.PKCS1v15(),hashes.SHA256())
(OUT/'update.json').write_text(json.dumps({'payload':base64.b64encode(payload).decode(),'signature':base64.b64encode(signature).decode()},separators=(',',':')))
print('Signed release',REVISION,'with',len(files),'assets;',bundle.stat().st_size,'bytes')
