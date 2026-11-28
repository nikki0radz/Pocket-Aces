package com.nicole.highfive;

import android.Manifest;
import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothServerSocket;
import android.bluetooth.BluetoothSocket;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.os.Handler;
import android.os.Looper;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceResponse;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.IOException;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class MainActivity extends Activity {
 private static final UUID SERVICE = UUID.fromString("d24bd453-944f-48b4-ae04-3824c92cc195");
 private WebView web;
 private BluetoothAdapter adapter;
 private volatile BluetoothSocket socket;
 private volatile BluetoothServerSocket server;
 private volatile int generation=0;
 private final ExecutorService writes=Executors.newSingleThreadExecutor();
 private String pending="";
 private volatile boolean alive=true;
 private ContentUpdates updates;
 private boolean pageReady=false,recovered=false;
 private final Handler ui=new Handler(Looper.getMainLooper());

 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,WindowManager.LayoutParams.FLAG_FULLSCREEN);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  getWindow().setNavigationBarColor(Color.rgb(7,61,41));
  if(Build.VERSION.SDK_INT>=30)getWindow().setDecorFitsSystemWindows(false);
  BluetoothManager manager=(BluetoothManager)getSystemService(BLUETOOTH_SERVICE);
  adapter=manager==null?null:manager.getAdapter();
  updates=new ContentUpdates(this,new ContentUpdates.Listener(){public void event(JSONObject e){emit(e);}public void reload(){loadApp();}});
  web=new WebView(this);web.setBackgroundColor(Color.rgb(7,61,41));
  WebSettings settings=web.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);
  settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);
  settings.setJavaScriptCanOpenWindowsAutomatically(false);settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
  web.setWebViewClient(new WebViewClient(){@Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}@Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return updates.resource(r.getUrl().toString());}});
  web.addJavascriptInterface(new Bridge(),"Android");
  web.setOnApplyWindowInsetsListener((v,insets)->{
   if(Build.VERSION.SDK_INT>=30){android.graphics.Insets bars=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());v.setPadding(bars.left,bars.top,bars.right,bars.bottom);}
   else v.setPadding(insets.getSystemWindowInsetLeft(),0,insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
   return insets;
  });
  setContentView(web);loadApp();
  if(Build.VERSION.SDK_INT>=33)getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,()->requestBack());
 }
 private void loadApp(){if(!alive||web==null)return;pageReady=false;web.loadUrl(ContentUpdates.ORIGIN+"/index.html");ui.postDelayed(()->{if(alive&&!pageReady&&!recovered){recovered=true;updates.recover();}},15000);}
 @Override protected void onResume(){super.onResume();if(updates!=null&&pageReady)updates.check(false);}
 private JSONObject event(String type){JSONObject o=new JSONObject();try{o.put("type",type);}catch(Exception ignored){}return o;}
 private void emit(JSONObject e){if(!alive)return;runOnUiThread(()->{if(alive&&web!=null)web.evaluateJavascript("window.nativeEvent&&window.nativeEvent("+e.toString()+")",null);});}
 private void status(String type,String message){JSONObject o=event(type);try{o.put("message",message);}catch(Exception ignored){}emit(o);}
 private boolean ready(String action){
  if(adapter==null){status("error","This phone does not support Bluetooth. Practice mode still works.");return false;}
  if(Build.VERSION.SDK_INT>=31&&checkSelfPermission(Manifest.permission.BLUETOOTH_CONNECT)!=PackageManager.PERMISSION_GRANTED){pending=action;requestPermissions(new String[]{Manifest.permission.BLUETOOTH_CONNECT},11);return false;}
  if(!adapter.isEnabled()){pending=action;startActivityForResult(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE),12);return false;}
  return true;
 }
 private void resumePending(){String p=pending;pending="";if(p.equals("host"))host();else if(p.equals("devices"))devices();else if(p.startsWith("connect:"))connect(p.substring(8));}
 @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grants){super.onRequestPermissionsResult(code,permissions,grants);if(code==11){if(grants.length>0&&grants[0]==PackageManager.PERMISSION_GRANTED)resumePending();else{pending="";status("error","Nearby devices permission is needed to play together. Allow it in Android app settings, or use practice mode.");}}}
 @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request==12){if(result==RESULT_OK)resumePending();else{pending="";status("error","Turn Bluetooth on to play together.");}}}
 private void close(){
  generation++;
  BluetoothServerSocket oldServer=server;server=null;BluetoothSocket oldSocket=socket;socket=null;
  try{if(oldServer!=null)oldServer.close();}catch(Exception ignored){}
  try{if(oldSocket!=null)oldSocket.close();}catch(Exception ignored){}
 }
 private void host(){
  if(!ready("host"))return;close();final int g=generation;
  status("hosting","Waiting for the other phone…");
  new Thread(()->{try{
   BluetoothServerSocket s=adapter.listenUsingRfcommWithServiceRecord("High Five",SERVICE);
   if(g!=generation){s.close();return;}server=s;
   BluetoothSocket accepted=s.accept();s.close();
   if(g!=generation){accepted.close();return;}server=null;connected(accepted,g,"host");
  }catch(Exception e){if(g==generation)status("error","Could not host. Check Bluetooth is on, then try again.");}},"highfive-host").start();
 }
 private void devices(){
  if(!ready("devices"))return;
  JSONObject o=event("devices");JSONArray list=new JSONArray();
  try{for(BluetoothDevice d:adapter.getBondedDevices()){JSONObject row=new JSONObject();row.put("name",d.getName()==null?"Android phone":d.getName());row.put("address",d.getAddress());list.put(row);}o.put("devices",list);emit(o);}catch(Exception e){status("error","Could not read paired phones. Open Bluetooth settings to pair first.");}
 }
 private void connect(String address){
  if(!BluetoothAdapter.checkBluetoothAddress(address)){status("error","Choose a phone from the list.");return;}
  if(!ready("connect:"+address))return;close();final int g=generation;status("connecting","Connecting to the other phone…");
  new Thread(()->{try{
   BluetoothSocket s=adapter.getRemoteDevice(address).createRfcommSocketToServiceRecord(SERVICE);
   if(g!=generation){s.close();return;}socket=s;s.connect();
   if(g!=generation){s.close();return;}connected(s,g,"guest");
  }catch(Exception e){if(g==generation){close();status("error","Could not connect. Pair the phones in Bluetooth settings, press Host on the other phone, then try Join again.");}}},"highfive-connect").start();
 }
 private void connected(BluetoothSocket s,int g,String role)throws Exception{
  socket=s;JSONObject o=event("connected");o.put("role",role);emit(o);
  InputStream in=s.getInputStream();ByteArrayOutputStream line=new ByteArrayOutputStream();
  try{int b;while(g==generation&&(b=in.read())!=-1){if(b==10){if(line.size()>0){String raw=new String(line.toByteArray(),StandardCharsets.UTF_8);line.reset();JSONObject message=new JSONObject(raw);JSONObject ev=event("message");ev.put("data",message);emit(ev);}}else{if(line.size()>=16384)throw new IOException("Message too large");line.write(b);}}}
  finally{if(g==generation){close();status("disconnected","Connection lost. Your last result is kept. Host and join again to start a fresh match.");}}
 }
 private final class Bridge {
  @JavascriptInterface public void host(){runOnUiThread(()->MainActivity.this.host());}
  @JavascriptInterface public void devices(){runOnUiThread(()->MainActivity.this.devices());}
  @JavascriptInterface public void connect(String address){runOnUiThread(()->MainActivity.this.connect(address));}
  @JavascriptInterface public void pairing(){runOnUiThread(()->startActivity(new Intent(Settings.ACTION_BLUETOOTH_SETTINGS)));}
  @JavascriptInterface public void disconnect(){runOnUiThread(()->{close();status("closed","");});}
  @JavascriptInterface public void copyRoomCode(String code){if(code!=null&&code.matches("[A-HJ-NP-Z2-9]{8}"))runOnUiThread(()->{ClipboardManager c=(ClipboardManager)getSystemService(CLIPBOARD_SERVICE);if(c!=null)c.setPrimaryClip(ClipData.newPlainText("High Five room",code));});}
  @JavascriptInterface public void quit(){runOnUiThread(()->finish());}
  @JavascriptInterface public void ready(){runOnUiThread(()->{pageReady=true;updates.ready();});}
  @JavascriptInterface public void checkUpdates(){updates.check(true);}
  @JavascriptInterface public void applyUpdate(){runOnUiThread(()->{if(updates.hasStaged()){close();updates.apply();}});}
  @JavascriptInterface public void installUpdate(){runOnUiThread(()->{String url=updates.latestApk();if(!url.isEmpty())try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception ignored){}});}
  @JavascriptInterface public void resetDesign(){runOnUiThread(()->{close();updates.fallback();});}
  @JavascriptInterface public void openPocketAces(){runOnUiThread(()->{try{Intent app=getPackageManager().getLaunchIntentForPackage("uk.co.nicole.pocketaces");if(app!=null)startActivity(app);else startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("https://pocket-aces.nikki0radz.chatgpt.site")));}catch(Exception e){status("error","Pocket Aces could not open right now.");}});}
  @JavascriptInterface public void send(String raw){if(raw==null||raw.length()>16384)return;final int g=generation;writes.submit(()->{try{BluetoothSocket s=socket;if(s==null||g!=generation)return;OutputStream out=s.getOutputStream();out.write((new JSONObject(raw).toString()+"\n").getBytes(StandardCharsets.UTF_8));out.flush();}catch(Exception e){if(g==generation){close();status("disconnected","Connection lost. Reconnect from the home screen.");}}});}
  @JavascriptInterface public void tap(){runOnUiThread(()->web.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP));}
 }
 private void requestBack(){if(web!=null)web.evaluateJavascript("window.backAction&&window.backAction()",null);}
 @Override public void onBackPressed(){requestBack();}
 @Override protected void onDestroy(){alive=false;ui.removeCallbacksAndMessages(null);close();if(updates!=null)updates.close();writes.shutdownNow();if(web!=null){web.removeJavascriptInterface("Android");web.destroy();web=null;}super.onDestroy();}
}
