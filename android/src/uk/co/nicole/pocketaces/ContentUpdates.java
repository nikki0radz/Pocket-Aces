package uk.co.nicole.pocketaces;
import android.content.*;
import org.json.*;
import java.io.*;
import java.net.*;
import javax.net.ssl.HttpsURLConnection;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicBoolean;

/** Signed local content only. No account cookies, credentials or app permissions are updated. */
public final class ContentUpdates {
 public static final int NATIVE_VERSION=7;
 public static final long BUNDLED_REVISION=2026120903L;
 static final String BASE="https://raw.githubusercontent.com/nikki0radz/Pocket-Aces/main/pocket-updates/";
 static final ExecutorService EXEC=Executors.newSingleThreadExecutor();static final AtomicBoolean BUSY=new AtomicBoolean(false);
 final Context context;final SharedPreferences prefs;final File root;final byte[] key;volatile Set<String> paths=Collections.emptySet();volatile File activeDir=null;volatile String status="current";
 public interface Listener{void result(JSONObject value);}
 public ContentUpdates(Context c)throws Exception{context=c.getApplicationContext();prefs=context.getSharedPreferences("content-updates",Context.MODE_PRIVATE);root=new File(context.getFilesDir(),"signed-content");root.mkdirs();try(InputStream in=context.getAssets().open("update-public.txt")){key=java.util.Base64.getDecoder().decode(new String(read(in,8192),StandardCharsets.UTF_8).trim());}}
 static byte[] read(InputStream in,int limit)throws Exception{ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] buf=new byte[8192];int n;while((n=in.read(buf))!=-1){if(out.size()+n>limit)throw new IOException("Content too large");out.write(buf,0,n);}return out.toByteArray();}
 static byte[] bytes(File file,int limit)throws Exception{try(InputStream in=new FileInputStream(file)){return read(in,limit);}}
 static void write(File file,byte[] data)throws Exception{File parent=file.getParentFile();if(!parent.exists()&&!parent.mkdirs())throw new IOException("Storage unavailable");try(FileOutputStream out=new FileOutputStream(file)){out.write(data);out.getFD().sync();}}
 boolean verified(JSONObject m){return m.optInt("schema")==1&&UpdateVerifier.verify(key,m.optLong("revision"),m.optInt("minNative"),m.optInt("bytes"),m.optString("sha256"),m.optString("file"),m.optString("signature"),NATIVE_VERSION,BUNDLED_REVISION-1);}
 File directory(long revision){return new File(root,"revision-"+revision);}
 Set<String> validate(File dir,JSONObject manifest,boolean install)throws Exception{
  if(!verified(manifest))throw new SecurityException("Invalid update signature");
  byte[] data=bytes(new File(dir,"bundle.json"),5*1024*1024);
  if(data.length!=manifest.getInt("bytes")||!UpdateVerifier.digest(data).equals(manifest.getString("sha256")))throw new SecurityException("Invalid update hash");
  JSONObject bundle=new JSONObject(new String(data,StandardCharsets.UTF_8));if(bundle.optInt("schema")!=1||bundle.optLong("revision")!=manifest.getLong("revision"))throw new SecurityException("Invalid bundle version");
  JSONObject files=bundle.getJSONObject("files");if(files.length()>150||!files.has("index.html")||!files.has("app.js")||!files.has("engine.js"))throw new SecurityException("Incomplete update");
  Set<String> names=new HashSet<>();int total=0;
  for(Iterator<String> it=files.keys();it.hasNext();){String name=it.next();if(!UpdateVerifier.safePath(name))throw new SecurityException("Unsafe update path");byte[] content=java.util.Base64.getDecoder().decode(files.getString(name));total+=content.length;if(content.length>4*1024*1024||total>12*1024*1024)throw new IOException("Content too large");File target=new File(new File(dir,"web"),name);if(install)write(target,content);else if(!UpdateVerifier.digest(bytes(target,4*1024*1024)).equals(UpdateVerifier.digest(content)))throw new IOException("Saved content is damaged");names.add(name);}
  return Collections.unmodifiableSet(names);
 }
 public void launch(){
  // A newer APK supersedes old downloaded content without offering it again.
  if(prefs.getLong("active",0)<=BUNDLED_REVISION)prefs.edit().putLong("active",0).putLong("previous",0).putBoolean("trial",false).commit();
  if(prefs.getLong("pending",0)<=BUNDLED_REVISION)prefs.edit().putLong("pending",0).commit();
  if(prefs.getBoolean("trial",false))rollback();
  long pending=prefs.getLong("pending",0),active=prefs.getLong("active",0);
  if(pending>Math.max(active,BUNDLED_REVISION))try{JSONObject m=new JSONObject(new String(bytes(new File(directory(pending),"manifest.json"),65536),StandardCharsets.UTF_8));validate(directory(pending),m,false);prefs.edit().putLong("previous",active).putLong("active",pending).putLong("pending",0).putBoolean("trial",true).commit();}catch(Exception e){prefs.edit().putLong("pending",0).apply();}
  active=prefs.getLong("active",0);
  if(active>BUNDLED_REVISION)try{File dir=directory(active);JSONObject m=new JSONObject(new String(bytes(new File(dir,"manifest.json"),65536),StandardCharsets.UTF_8));paths=validate(dir,m,false);activeDir=dir;}catch(Exception e){rollback();}
 }
 public void healthy(){prefs.edit().putBoolean("trial",false).apply();}
 public void rollback(){long bad=prefs.getLong("active",0);prefs.edit().putLong("failed",Math.max(bad,prefs.getLong("failed",0))).putLong("active",prefs.getLong("previous",0)).putLong("previous",0).putLong("pending",0).putBoolean("trial",false).commit();paths=Collections.emptySet();activeDir=null;}
 public boolean trial(){return prefs.getBoolean("trial",false);}
 public File file(String path){File dir=activeDir;return dir!=null&&paths.contains(path)?new File(new File(dir,"web"),path):null;}
 public Set<String> paths(){return paths;}
 public JSONObject state(){JSONObject out=new JSONObject();try{out.put("type","content-update");android.content.pm.PackageInfo info=context.getPackageManager().getPackageInfo(context.getPackageName(),0);out.put("nativeVersionName",info.versionName);out.put("nativeVersionCode",info.versionCode);out.put("status",status);out.put("activeRevision",Math.max(BUNDLED_REVISION,prefs.getLong("active",0)));out.put("pendingRevision",prefs.getLong("pending",0));out.put("lastChecked",prefs.getLong("lastChecked",0));out.put("automatic",true);}catch(Exception ignored){}return out;}
 byte[] download(String name,int max)throws Exception{
  if(!name.equals("update.json")&&!name.matches("content-[0-9]{1,18}\\.json"))throw new SecurityException("Unexpected update URL");
  HttpsURLConnection c=(HttpsURLConnection)new URL(BASE+name).openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(8000);c.setReadTimeout(12000);c.setRequestProperty("Cache-Control","no-cache");c.setRequestProperty("Accept","application/json");
  try{if(c.getResponseCode()!=200)throw new IOException("Update unavailable");if(c.getContentLengthLong()>max)throw new IOException("Update too large");try(InputStream in=c.getInputStream()){return read(in,max);}}finally{c.disconnect();}
 }
 public void check(boolean force,Listener listener){
  if(!force&&System.currentTimeMillis()-prefs.getLong("lastChecked",0)<6*60*60*1000L){listener.result(state());return;}
  if(!BUSY.compareAndSet(false,true)){listener.result(state());return;}status="checking";listener.result(state());
  EXEC.execute(()->{try{
    byte[] manifestData=download("update.json",65536);JSONObject m=new JSONObject(new String(manifestData,StandardCharsets.UTF_8));
    if(!verified(m))throw new SecurityException("Invalid update");long revision=m.getLong("revision");
    if(revision>Math.max(Math.max(BUNDLED_REVISION,prefs.getLong("active",0)),Math.max(prefs.getLong("pending",0),prefs.getLong("failed",0)))){
      byte[] bundle=download(m.getString("file"),5*1024*1024);if(bundle.length!=m.getInt("bytes")||!UpdateVerifier.digest(bundle).equals(m.getString("sha256")))throw new SecurityException("Invalid download");
      File dir=directory(revision);write(new File(dir,"bundle.json"),bundle);validate(dir,m,true);write(new File(dir,"manifest.json"),manifestData);prefs.edit().putLong("pending",revision).commit();
    }
    status=prefs.getLong("pending",0)>0?"ready":"current";prefs.edit().putLong("lastChecked",System.currentTimeMillis()).apply();
   }catch(Exception e){status="offline";}finally{BUSY.set(false);listener.result(state());}});
 }
}
