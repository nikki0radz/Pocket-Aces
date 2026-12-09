import test from 'node:test';import assert from 'node:assert/strict';import {generateKeyPairSync,sign} from 'node:crypto';import {mkdtemp,writeFile,rm,readFile} from 'node:fs/promises';import {join} from 'node:path';import {tmpdir} from 'node:os';import {spawnSync} from 'node:child_process';
test('native content verification rejects tampering, downgrade, incompatible native code and unsafe paths',async()=>{
 const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});const key=publicKey.export({type:'spki',format:'der'}).toString('base64'),sha='a'.repeat(64),payload='1\n42\n6\n100\n'+sha+'\ncontent-42.json',sig=sign('RSA-SHA256',Buffer.from(payload),privateKey).toString('base64');
 const dir=await mkdtemp(join(tmpdir(),'pocket-updates-'));
 try{const harness=join(dir,'UpdateCheck.java');await writeFile(harness,`import uk.co.nicole.pocketaces.UpdateVerifier;import java.util.Base64;
public class UpdateCheck {public static void main(String[] args)throws Exception{
 byte[] key=Base64.getDecoder().decode("${key}");String sha="${sha}",sig="${sig}";
 if(!UpdateVerifier.verify(key,42,6,100,sha,"content-42.json",sig,6,41))throw new AssertionError("valid signature");
 if(UpdateVerifier.verify(key,43,6,100,sha,"content-43.json",sig,6,41))throw new AssertionError("tampered revision");
 if(UpdateVerifier.verify(key,42,6,100,sha,"content-42.json",sig,6,42))throw new AssertionError("downgrade");
 if(UpdateVerifier.verify(key,42,6,100,sha,"content-42.json",sig,5,41))throw new AssertionError("native compatibility");
 if(UpdateVerifier.verify(key,42,6,100,sha,"../content-42.json",sig,6,41))throw new AssertionError("file path");
 for(String p:new String[]{"../app.js","/app.js","assets/../app.js","assets/%2e%2e/app.js","file:///app.js","downloads/app.js",".openai/test.json"})if(UpdateVerifier.safePath(p))throw new AssertionError(p);
 for(String p:new String[]{"app.js","assets/card.svg","new-chapter.js"})if(!UpdateVerifier.safePath(p))throw new AssertionError(p);
 if(!UpdateVerifier.digest("abc".getBytes("UTF-8")).equals("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"))throw new AssertionError("hash");
 }} `);
 const source=new URL('../android/src/uk/co/nicole/pocketaces/UpdateVerifier.java',import.meta.url).pathname;
 const c=spawnSync('java',['-m','jdk.compiler/com.sun.tools.javac.Main','-d',dir,source,harness],{encoding:'utf8'});assert.equal(c.status,0,c.stderr);const r=spawnSync('java',['-cp',dir,'UpdateCheck'],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);
 }finally{await rm(dir,{recursive:true,force:true});}
});
