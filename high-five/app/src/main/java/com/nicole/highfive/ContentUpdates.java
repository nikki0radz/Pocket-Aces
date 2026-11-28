package com.nicole.highfive;
import android.app.Activity;
import android.content.SharedPreferences;
import android.util.Base64;
import android.webkit.WebResourceResponse;
import org.json.*;
import java.io.*;
import java.net.*;
import java.util.*;
import java.util.concurrent.*;

public final class ContentUpdates {
 public interface Listener{void event(JSONObject value);void reload();}
 public static final String ORIGIN="https://high-five.local";
 public static final int NATIVE_VERSION=4,BUNDLED_REVISION=5;
 private final Activity activity;private final Listener listener;private final SharedPreferences prefs;
 private final ExecutorService work=Executors.newSingleThreadExecutor();
 private volatile File active;private volatile int staged=0;private volatile boolean checking=false;
 private long lastCheck=0;private volatile boolean closed=false;private volatile String apkUrl="";private volatile boolean apkAvailable=false;
 public ContentUpdates(Activity a,Listener l){activity=a;listener=l;prefs=a.getSharedPreferences("content-updates",0);int revision=prefs.getInt("active",BUNDLED_REVISION);if(prefs.getBoolean("trial",false)){int rejected=revision;revision=prefs.getInt("lastGood",BUNDLED_REVISION);prefs.edit().putInt("rejected",rejected).putInt("active",revision).putBoolean("trial",false).apply();}File f=folder(revision);if(revision>BUNDLED_REVISION&&new File(f,"index.html").isFile()){active=f;prefs.edit().putBoolean("trial",true).apply();}else active=null;}
 private File folder(int rev){return new File(activity.getFilesDir(),"content/rev-"+rev);}
 private int revision(){return active==null?BUNDLED_REVISION:prefs.getInt("active",BUNDLED_REVISION);}
 private void event(String state,String message){if(closed)return;JSONObject e=new JSONObject();try{e.put("type","update");e.put("state",state);e.put("revision",revision());e.put("apkAvailable",apkAvailable);e.put("message",message);}catch(Exception ignored){}activity.runOnUiThread(()->{if(!closed)listener.event(e);});}
 public void ready(){prefs.edit().putBoolean("trial",false).putInt("lastGood",revision()).apply();event("current","Your Clubhouse design is ready offline.");check(false);}
 public void check(boolean force){if(closed||checking||(!force&&System.currentTimeMillis()-lastCheck<30*60*1000L))return;checking=true;lastCheck=System.currentTimeMillis();if(force)event("checking","Checking for fresh designs and lessons…");work.submit(()->{try{
  byte[] envelope=download(UpdatePolicy.ROOT+"update.json",48*1024);JSONObject outer=new JSONObject(new String(envelope,"UTF-8"));byte[] payload=Base64.decode(outer.getString("payload"),Base64.DEFAULT),signature=Base64.decode(outer.getString("signature"),Base64.DEFAULT);
  if(!UpdatePolicy.verify(payload,signature,Base64.decode(UpdateKey.VALUE,Base64.DEFAULT)))throw new IOException("Signature mismatch");JSONObject manifest=new JSONObject(new String(payload,"UTF-8"));int rev=manifest.getInt("revision");if(rev<1||manifest.getInt("protocol")!=2)throw new IOException("Incompatible release");String candidate=manifest.optString("apkUrl","");if(UpdatePolicy.allowedUrl(candidate)&&candidate.startsWith(UpdatePolicy.ROOT+"releases/")&&candidate.endsWith(".apk")){apkUrl=candidate;apkAvailable=manifest.optInt("nativeVersion",NATIVE_VERSION)>NATIVE_VERSION;}
  if(manifest.getInt("minNative")>NATIVE_VERSION){event("apk","An Android app update is available. New designs need the newer app; your current version still works offline.");return;}
  if(rev<=revision()){if(force||apkAvailable)event(apkAvailable?"apk":"current",apkAvailable?"An Android update is available. Your current design still works offline.":"You have the latest design and lessons.");return;}
  if(rev==prefs.getInt("rejected",-1)){if(force)event("current","Kept your last working design. The next fresh release will update automatically.");return;}
  String url=manifest.getString("bundleUrl");if(!url.startsWith(UpdatePolicy.ROOT+"releases/")||!UpdatePolicy.allowedUrl(url))throw new IOException("Invalid release URL");
  byte[] bundle=download(url,8*1024*1024);if(!UpdatePolicy.digest(bundle).equals(manifest.getString("sha256")))throw new IOException("Digest mismatch");
  Set<String> files=new HashSet<>();JSONArray array=manifest.getJSONArray("files");for(int i=0;i<array.length();i++){String p=array.getString(i);if(!UpdatePolicy.safePath(p)||!files.add(p))throw new IOException("Invalid file list");}
  File temp=new File(activity.getFilesDir(),"content/staging");UpdatePolicy.delete(temp);if(!temp.mkdirs())throw new IOException("Cannot stage update");UpdatePolicy.extract(bundle,temp,files);
  File dest=folder(rev);UpdatePolicy.delete(dest);if(!temp.renameTo(dest))throw new IOException("Cannot commit update");staged=rev;event("ready","New design downloaded. It will apply on the home screen.");
 }catch(Exception e){if(force)event("offline","No update connection right now. Your last working design is ready offline.");}finally{checking=false;}});}
 private byte[] download(String url,int max)throws Exception{if(!UpdatePolicy.allowedUrl(url))throw new IOException("Invalid URL");HttpURLConnection c=(HttpURLConnection)new URL(url).openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(10000);c.setReadTimeout(15000);c.setRequestProperty("Cache-Control","no-cache");c.setRequestProperty("User-Agent","HighFive/0.4");try{if(c.getResponseCode()!=200)throw new IOException("Update unavailable");return UpdatePolicy.read(c.getInputStream(),max);}finally{c.disconnect();}}
 public void apply(){if(staged<=revision()||closed)return;active=folder(staged);prefs.edit().putInt("active",staged).putBoolean("trial",true).apply();staged=0;activity.runOnUiThread(()->{if(!closed)listener.reload();});}
 public boolean hasStaged(){return staged>revision();}
 public String latestApk(){return apkAvailable?apkUrl:"";}
 public void recover(){int rejected=revision(),good=prefs.getInt("lastGood",BUNDLED_REVISION);File f=folder(good);active=good>BUNDLED_REVISION&&new File(f,"index.html").isFile()?f:null;staged=0;prefs.edit().putInt("rejected",rejected).putInt("active",active==null?BUNDLED_REVISION:good).putBoolean("trial",false).apply();activity.runOnUiThread(()->{if(!closed)listener.reload();});}
 public void fallback(){active=null;staged=0;prefs.edit().putInt("active",BUNDLED_REVISION).putBoolean("trial",false).apply();activity.runOnUiThread(()->{if(!closed)listener.reload();});}
 public WebResourceResponse resource(String url){try{URI u=new URI(url);if(!"https".equals(u.getScheme())||!"high-five.local".equals(u.getHost())||u.getPort()!=-1)return error();String path=u.getPath().equals("/")?"index.html":u.getPath().substring(1);if(!UpdatePolicy.safePath(path))return error();InputStream in;File current=active;if(current==null)in=activity.getAssets().open(path);else in=new FileInputStream(new File(current,path));String mime=path.endsWith(".html")?"text/html":path.endsWith(".js")?"text/javascript":path.endsWith(".css")?"text/css":path.endsWith(".png")?"image/png":path.endsWith(".svg")?"image/svg+xml":"application/octet-stream";Map<String,String> headers=new HashMap<>();headers.put("Cache-Control","no-store");headers.put("X-Content-Type-Options","nosniff");headers.put("Content-Security-Policy","default-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src https://high-five-clubhouse.nikki0radz.chatgpt.site; object-src 'none'; base-uri 'none'; frame-src 'none'");return new WebResourceResponse(mime,"UTF-8",200,"OK",headers,in);}catch(Exception e){return error();}}
 private WebResourceResponse error(){return new WebResourceResponse("text/plain","UTF-8",404,"Not found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
 public void close(){closed=true;work.shutdownNow();}
}
