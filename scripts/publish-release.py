#!/usr/bin/env python3
"""Sign APK release metadata after building. Publish metadata and APK atomically."""
import base64,hashlib,json
from datetime import datetime,timezone
from pathlib import Path
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes
root=Path(__file__).resolve().parents[1]
package=json.loads((root/'package.json').read_text())
name='Pocket-Aces-'+package['version']+'.apk'
apk=root/'downloads'/name
release={
 'versionName':package['version'],'versionCode':package['androidVersionCode'],
 'downloadUrl':'https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/downloads/'+name,
 'apkSha256':hashlib.sha256(apk.read_bytes()).hexdigest(),
 'publishedAt':datetime.now(timezone.utc).isoformat(),
 'notes':[
  'App version and update checker in Settings.',
  'See the installed APK, design version, latest release and last successful check.',
  'Download a newer APK directly without signing in; Android confirms installation.',
  'Design updates stay automatic and your learning progress is preserved.'
 ]}
password=(root/'signing/password.txt').read_bytes().strip()
key,_,_=pkcs12.load_key_and_certificates((root/'signing/pocket-aces.jks').read_bytes(),password)
payload=json.dumps(release,separators=(',',':'),ensure_ascii=False).encode()
signature=base64.b64encode(key.sign(payload,padding.PKCS1v15(),hashes.SHA256())).decode()
target=root/'pocket-updates/release.json'
target.write_text(json.dumps({'release':release,'signature':signature},ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'version':release['versionName'],'sha256':release['apkSha256']}))
