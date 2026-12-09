package uk.co.nicole.pocketaces;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
public final class UpdateVerifier {
 public static boolean safePath(String path){return path!=null&&path.length()<=150&&path.matches("(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(?:html|js|css|json|svg|png|jpg|webmanifest)")&&!path.startsWith("downloads/");}
 public static String payload(long revision,int minNative,int bytes,String sha,String file){return "1\n"+revision+"\n"+minNative+"\n"+bytes+"\n"+sha+"\n"+file;}
 public static boolean verify(byte[] publicDer,long revision,int minNative,int bytes,String sha,String file,String signature,int nativeVersion,long minimum){
  try{
   if(revision<=minimum||minNative<1||minNative>nativeVersion||bytes<1||bytes>5*1024*1024||!sha.matches("[a-f0-9]{64}")||!file.equals("content-"+revision+".json"))return false;
   PublicKey key=KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(publicDer));Signature verifier=Signature.getInstance("SHA256withRSA");verifier.initVerify(key);verifier.update(payload(revision,minNative,bytes,sha,file).getBytes(java.nio.charset.StandardCharsets.UTF_8));return verifier.verify(Base64.getDecoder().decode(signature));
  }catch(Exception e){return false;}
 }
 public static String digest(byte[] bytes)throws Exception{byte[] hash=MessageDigest.getInstance("SHA-256").digest(bytes);StringBuilder out=new StringBuilder();for(byte b:hash)out.append(String.format("%02x",b&255));return out.toString();}
}
