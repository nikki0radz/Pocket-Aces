#!/usr/bin/env python3
"""Dependency-free Android build using Android build tools + ECJ. No network needed."""
import os, pathlib, subprocess, secrets, shutil, zipfile, base64
from cryptography.hazmat.primitives.serialization import pkcs12, Encoding, PublicFormat
ROOT=pathlib.Path(__file__).resolve().parent
SDK=pathlib.Path(os.environ.get('HIGH_FIVE_SDK','/workspace/scratch/bf431c594d98/android-sdk'))
TOOLS=SDK/'android-15'; PLATFORM=SDK/'android-35/android.jar'
BUILD=ROOT/'build'; BUILD.mkdir(exist_ok=True)
SIGN=ROOT/'signing'; SIGN.mkdir(exist_ok=True)
def run(args): subprocess.run([str(a) for a in args],check=True,cwd=ROOT)
if not (SIGN/'key.jks').exists():
    (SIGN/'password.txt').write_text(secrets.token_hex(24));os.chmod(SIGN/'password.txt',0o600)
    run(['keytool','-genkeypair','-keystore',SIGN/'key.jks','-storepass:file',SIGN/'password.txt','-keypass:file',SIGN/'password.txt','-alias','highfive','-keyalg','RSA','-keysize','2048','-validity','10000','-dname','CN=High Five, O=Nicole, C=IE'])
for d in ['classes','dex']:
    shutil.rmtree(BUILD/d,ignore_errors=True);(BUILD/d).mkdir()
main=ROOT/'app/src/main'
key,certificate,chain=pkcs12.load_key_and_certificates((SIGN/'key.jks').read_bytes(),(SIGN/'password.txt').read_bytes())
public=base64.b64encode(key.public_key().public_bytes(Encoding.DER,PublicFormat.SubjectPublicKeyInfo)).decode()
(main/'java/com/nicole/highfive/UpdateKey.java').write_text('package com.nicole.highfive; public final class UpdateKey { public static final String VALUE="'+public+'"; }')
run([TOOLS/'aapt','package','-f','-M',main/'AndroidManifest.xml','-S',main/'res','-A',main/'assets','-I',PLATFORM,'-F',BUILD/'unsigned.apk'])
run(['java','-jar',SDK/'ecj.jar','-8','-nowarn','-classpath',PLATFORM,'-d',BUILD/'classes',*list((main/'java').rglob('*.java'))])
run(['java','-cp',TOOLS/'lib/d8.jar','com.android.tools.r8.D8','--lib',PLATFORM,'--min-api','26','--output',BUILD/'dex',*list((BUILD/'classes').rglob('*.class'))])
with zipfile.ZipFile(BUILD/'unsigned.apk','a',compression=zipfile.ZIP_DEFLATED) as z:
    for f in (BUILD/'dex').glob('*.dex'): z.write(f,f.name)
run([TOOLS/'zipalign','-f','-p','4',BUILD/'unsigned.apk',BUILD/'aligned.apk'])
output=ROOT.parent/'High-Five-0.3.0.apk'
run(['java','-jar',TOOLS/'lib/apksigner.jar','sign','--ks',SIGN/'key.jks','--ks-key-alias','highfive','--ks-pass','file:'+str(SIGN/'password.txt'),'--out',output,BUILD/'aligned.apk'])
run(['java','-jar',TOOLS/'lib/apksigner.jar','verify','--verbose',output])
print('APK:',output,'bytes:',output.stat().st_size)
