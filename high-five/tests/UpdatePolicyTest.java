package com.nicole.highfive;
import java.io.*;import java.nio.charset.StandardCharsets;import java.nio.file.*;import java.security.*;import java.util.*;import java.util.zip.*;
public final class UpdatePolicyTest {
 static void check(boolean b){if(!b)throw new AssertionError();}
 static byte[] zip(String...names)throws Exception{ByteArrayOutputStream out=new ByteArrayOutputStream();try(ZipOutputStream z=new ZipOutputStream(out)){for(String n:names){z.putNextEntry(new ZipEntry(n));z.write("test".getBytes(StandardCharsets.UTF_8));z.closeEntry();}}return out.toByteArray();}
 static void reject(RunnableChecked action)throws Exception{boolean failed=false;try{action.run();}catch(Exception e){failed=true;}check(failed);}
 interface RunnableChecked{void run()throws Exception;}
 public static void main(String[] args)throws Exception{
  check(UpdatePolicy.allowedUrl(UpdatePolicy.ROOT+"update.json"));check(UpdatePolicy.allowedUrl(UpdatePolicy.ROOT+"releases/clubhouse-4.zip"));
  for(String u:new String[]{"http://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/high-five/update.json",UpdatePolicy.ROOT+"../other.zip",UpdatePolicy.ROOT+"%2e%2e/other.zip",UpdatePolicy.ROOT+"a?b=1","https://raw.githubusercontent.com.evil.test/nikki0radz/Pocket-Aces/main/high-five/a.zip","https://user@raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/high-five/a.zip"})check(!UpdatePolicy.allowedUrl(u));
  for(String p:new String[]{"../index.html","/index.html","a//b","a/./b","a\\b","a:b",""})check(!UpdatePolicy.safePath(p));check(UpdatePolicy.safePath("assets/pip.png"));
  KeyPairGenerator g=KeyPairGenerator.getInstance("RSA");g.initialize(2048);KeyPair k=g.generateKeyPair();byte[] payload="verified release".getBytes(StandardCharsets.UTF_8);Signature signer=Signature.getInstance("SHA256withRSA");signer.initSign(k.getPrivate());signer.update(payload);byte[] sig=signer.sign();check(UpdatePolicy.verify(payload,sig,k.getPublic().getEncoded()));payload[0]^=1;check(!UpdatePolicy.verify(payload,sig,k.getPublic().getEncoded()));
  check(UpdatePolicy.digest("abc".getBytes(StandardCharsets.UTF_8)).equals("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"));
  File dir=Files.createTempDirectory("highfive-update-test").toFile();Set<String> files=new HashSet<>(Arrays.asList("index.html","app.js","pip.js"));
  try{UpdatePolicy.extract(zip("index.html","app.js","pip.js"),dir,files);check(new File(dir,"app.js").isFile());reject(()->UpdatePolicy.extract(zip("index.html","app.js"),dir,files));reject(()->UpdatePolicy.extract(zip("index.html","app.js","pip.js","../escape.js"),dir,files));reject(()->UpdatePolicy.read(new ByteArrayInputStream(new byte[20]),10));}finally{UpdatePolicy.delete(dir);}
  System.out.println("Update policy passed: pinned HTTPS paths, signature verification and tampering, SHA-256, complete ZIP, traversal rejection, bounded downloads.");
 }
}
