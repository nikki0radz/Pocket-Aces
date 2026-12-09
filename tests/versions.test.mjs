import test from 'node:test';import assert from 'node:assert/strict';
import {generateKeyPairSync,sign,webcrypto} from 'node:crypto';
import {verifyRelease,fetchRelease,installedVersion,releaseSummary} from '../versions.js';
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const key=publicKey.export({type:'spki',format:'der'}).toString('base64');
const release={versionName:'0.5.1',versionCode:7,downloadUrl:'https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/downloads/Pocket-Aces-0.5.1.apk',apkSha256:'a'.repeat(64),publishedAt:'2026-12-09T20:00:00Z',notes:['Version checker']};
function signed(r=release){return {release:r,signature:sign('RSA-SHA256',Buffer.from(JSON.stringify(r)),privateKey).toString('base64')};}
test('only genuine signed release metadata can offer a download',async()=>{
 assert.deepEqual(await verifyRelease(signed(),key,webcrypto.subtle),release);
 const tampered=signed();tampered.release={...release,versionCode:8};await assert.rejects(verifyRelease(tampered,key,webcrypto.subtle));
 for(const url of ['http://raw.githubusercontent.com/app.apk','https://evil.test/app.apk','javascript:alert(1)','https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/downloads/other.apk'])await assert.rejects(verifyRelease(signed({...release,downloadUrl:url}),key,webcrypto.subtle));
 await assert.rejects(verifyRelease(signed({...release,versionCode:0}),key,webcrypto.subtle));
});
test('release checks distinguish success, network failure, invalid signatures and oversized data',async()=>{
 const options=body=>({subtle:webcrypto.subtle,fetcher:async()=>new Response(body,{status:200})});
 assert.deepEqual(await fetchRelease(key,options(JSON.stringify(signed()))),release);
 await assert.rejects(fetchRelease(key,{fetcher:async()=>new Response('',{status:503})}));
 await assert.rejects(fetchRelease(key,options('x'.repeat(32769))));
 await assert.rejects(fetchRelease(key,options(JSON.stringify({...signed(),signature:'AAAA'}))));
});
test('APK comparisons use native build numbers and never mistake design updates for APK installs',()=>{
 const checked={status:'checked',release},old=installedVersion({activeRevision:2026120903},true);
 assert.deepEqual(old,{name:'0.5.0',code:6});assert.match(releaseSummary(old,checked),/newer APK/);
 const current=installedVersion({nativeVersionName:'0.5.1',nativeVersionCode:7},true);assert.match(releaseSummary(current,checked),/up to date/);
 assert.match(releaseSummary({name:'0.6.0',code:8},checked),/newer than/);
 assert.equal(installedVersion({},false),null);assert.equal(installedVersion(null,true),null);
 assert.match(releaseSummary(old,{status:'offline',release}),/Couldn’t check/);
 assert.doesNotMatch(releaseSummary(old,{status:'idle'}),/up to date/);
});
