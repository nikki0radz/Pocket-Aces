package com.nicole.highfive;
import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.*;
import java.util.zip.*;

public final class UpdatePolicy {
 public static final String ROOT="https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/high-five/";
 public static boolean allowedUrl(String url){try{URI u=new URI(url);return "https".equals(u.getScheme())&&"raw.githubusercontent.com".equals(u.getHost())&&u.getPort()==-1&&u.getUserInfo()==null&&u.getQuery()==null&&u.getFragment()==null&&url.startsWith(ROOT)&&!u.getRawPath().contains("%")&&!Arrays.asList(u.getPath().split("/")).contains("..");}catch(Exception e){return false;}}
 public static boolean verify(byte[] payload,byte[] signature,byte[] publicKey)throws Exception{PublicKey key=KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(publicKey));Signature s=Signature.getInstance("SHA256withRSA");s.initVerify(key);s.update(payload);return s.verify(signature);}
 public static String digest(byte[] bytes)throws Exception{StringBuilder s=new StringBuilder();for(byte b:MessageDigest.getInstance("SHA-256").digest(bytes))s.append(String.format(Locale.US,"%02x",b&255));return s.toString();}
 public static byte[] read(InputStream in,int max)throws IOException{try(InputStream source=in;ByteArrayOutputStream out=new ByteArrayOutputStream()){byte[] buffer=new byte[8192];int n;while((n=source.read(buffer))!=-1){if(out.size()+n>max)throw new IOException("File too large");out.write(buffer,0,n);}return out.toByteArray();}}
 public static boolean safePath(String p){if(p==null||p.length()>150||p.startsWith("/")||p.contains("\\")||p.contains(":"))return false;for(String part:p.split("/",-1))if(part.isEmpty()||part.equals(".")||part.equals("..")||!part.matches("[A-Za-z0-9_.-]+"))return false;return true;}
 public static void extract(byte[] bytes,File directory,Set<String> expected)throws Exception{
  if(expected.size()>64||!expected.contains("index.html")||!expected.contains("app.js")||!expected.contains("pip.js"))throw new IOException("Incomplete app");
  Set<String> seen=new HashSet<>();long total=0;
  try(ZipInputStream zip=new ZipInputStream(new ByteArrayInputStream(bytes))){ZipEntry entry;while((entry=zip.getNextEntry())!=null){String p=entry.getName();if(entry.isDirectory()||!safePath(p)||!expected.contains(p)||!seen.add(p))throw new IOException("Invalid bundle entry");File dest=new File(directory,p);if(!dest.getCanonicalPath().startsWith(directory.getCanonicalPath()+File.separator))throw new IOException("Invalid path");File parent=dest.getParentFile();if(!parent.isDirectory()&&!parent.mkdirs())throw new IOException("Cannot create folder");try(FileOutputStream out=new FileOutputStream(dest)){byte[] buffer=new byte[8192];int n;long size=0;while((n=zip.read(buffer))!=-1){size+=n;total+=n;if(size>4*1024*1024||total>12*1024*1024)throw new IOException("Bundle too large");out.write(buffer,0,n);}}}}
  if(!seen.equals(expected))throw new IOException("Missing bundle entries");
 }
 public static void delete(File f){if(f==null||!f.exists())return;if(f.isDirectory()){File[] files=f.listFiles();if(files!=null)for(File child:files)delete(child);}f.delete();}
}
