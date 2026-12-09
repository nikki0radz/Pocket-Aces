export const interfaceVersion='0.5.1';
export const interfaceRevision=2026120903;
export const releaseUrl='https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/pocket-updates/release.json';
const downloadBase='https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/downloads/';
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));

// The original APK signing public key; the private key never enters the app.
export async function verifyRelease(envelope,publicKey,subtle=globalThis.crypto.subtle){
 const r=envelope?.release;
 if(!r||Object.keys(r).sort().join(',')!=='apkSha256,downloadUrl,notes,publishedAt,versionCode,versionName'||
   !Number.isSafeInteger(r.versionCode)||r.versionCode<1||!/^\d+\.\d+\.\d+$/.test(r.versionName)||
   !/^[a-f0-9]{64}$/.test(r.apkSha256)||r.downloadUrl!==downloadBase+'Pocket-Aces-'+r.versionName+'.apk'||
   !Array.isArray(r.notes)||r.notes.length>10||r.notes.some(s=>typeof s!=='string'||s.length>500)||
   typeof r.publishedAt!=='string'||!Number.isFinite(Date.parse(r.publishedAt)))throw new Error('Unverified release');
 const key=await subtle.importKey('spki',decode(publicKey),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 const okay=await subtle.verify('RSASSA-PKCS1-v1_5',key,decode(envelope.signature),new TextEncoder().encode(JSON.stringify(r)));
 if(!okay)throw new Error('Unverified release');
 return r;
}

export async function fetchRelease(publicKey,{fetcher=globalThis.fetch,subtle=globalThis.crypto.subtle}={}){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetcher(releaseUrl,{cache:'no-store',credentials:'omit',signal:controller.signal});
  if(!response.ok)throw new Error('Release check unavailable');
  const reader=response.body.getReader(),chunks=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>32768){await reader.cancel();throw new Error('Release response too large');}chunks.push(value);}
  const bytes=new Uint8Array(size);let at=0;for(const c of chunks){bytes.set(c,at);at+=c.length;}
  return await verifyRelease(JSON.parse(new TextDecoder().decode(bytes)),publicKey,subtle);
 }finally{clearTimeout(timeout);}
}

export function installedVersion(status,isAndroid){
 if(!isAndroid||!status)return null;
 if(Number.isInteger(status.nativeVersionCode)&&typeof status.nativeVersionName==='string')return {name:status.nativeVersionName,code:status.nativeVersionCode};
 // 0.5.0 was the only native build with this bridge but no package metadata.
 return {name:'0.5.0',code:6};
}

export function releaseSummary(installed,check){
 if(check.status==='checking')return 'Checking the latest APK…';
 if(check.status==='offline')return 'Couldn’t check the latest APK. Check your connection and try again.';
 if(!check.release)return 'Check for the latest APK.';
 if(!installed)return 'Latest Android APK: '+check.release.versionName;
 return check.release.versionCode>installed.code?'A newer APK is available. Install it over this app to keep your progress.':check.release.versionCode===installed.code?'Your APK is up to date.':'Your APK is newer than the published release.';
}
