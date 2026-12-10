package uk.co.nicole.pocketaces;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import android.graphics.Color;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.json.*;

public class MainActivity extends Activity {
  static final String HOME=BundledContent.ORIGIN;
  final Set<String> assets=new HashSet<>();WebView web;WebMessagePort port;boolean trusted=false;FrameLayout root;ValueCallback<Uri[]> chooser;String pendingNotes=null;ContentUpdates updates;
  @Override public void onCreate(Bundle state){
    super.onCreate(state);
    boolean newReminderSchedule=ReminderReceiver.migrate(this);
    try(InputStream input=getAssets().open("web-files.json")){
      ByteArrayOutputStream bytes=new ByteArrayOutputStream();byte[] buffer=new byte[4096];int size;while((size=input.read(buffer))!=-1)bytes.write(buffer,0,size);
      JSONArray files=new JSONArray(new String(bytes.toByteArray(),StandardCharsets.UTF_8));for(int i=0;i<files.length();i++)assets.add(files.getString(i));
    }catch(Exception e){new AlertDialog.Builder(this).setTitle("Please reinstall Pocket Aces").setMessage("The learning pages could not be opened.").setPositiveButton("Close",(d,w)->finish()).show();return;}
    try{updates=new ContentUpdates(this);updates.launch();}catch(Exception ignored){}
    root=new FrameLayout(this);
    if(Build.VERSION.SDK_INT>=30)getWindow().setDecorFitsSystemWindows(false);
    else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    root.setOnApplyWindowInsetsListener((view,insets)->{
      if(Build.VERSION.SDK_INT>=30){android.graphics.Insets bars=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());view.setPadding(bars.left,bars.top,bars.right,Math.max(bars.bottom,insets.getInsets(WindowInsets.Type.ime()).bottom));return WindowInsets.CONSUMED;}
      view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets.consumeSystemWindowInsets();
    });
    web=new WebView(this);root.addView(web,new FrameLayout.LayoutParams(-1,-1));setContentView(root);root.requestApplyInsets();appearance(ReminderReceiver.prefs(this).getBoolean("dark",false));
    WebSettings settings=web.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);settings.setCacheMode(WebSettings.LOAD_NO_CACHE);settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    web.setWebChromeClient(new WebChromeClient(){
      @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams options){if(!trusted||!BundledContent.isHome(view.getUrl()))return false;if(chooser!=null)chooser.onReceiveValue(null);chooser=callback;try{startActivityForResult(options.createIntent(),43);}catch(Exception e){chooser.onReceiveValue(null);chooser=null;}return true;}
    });
    web.setWebViewClient(new WebViewClient(){
      @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req){if(!"appassets.androidplatform.net".equals(req.getUrl().getHost()))return null;return bundled(req.getUrl().toString(),req.getMethod());}
      @Override public void onPageStarted(WebView view,String url,android.graphics.Bitmap icon){trusted=BundledContent.isHome(url);if(port!=null){port.close();port=null;}}
      @Override public void onPageFinished(WebView view,String url){if(BundledContent.isHome(url)){bridge();if(updates!=null&&updates.trial())new Handler().postDelayed(()->{if(!isDestroyed()&&updates.trial()){updates.rollback();web.loadUrl(HOME+"/#home");}},15000);}}
      @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req){if(!req.isForMainFrame())return false;Uri u=req.getUrl();if(BundledContent.isHome(u.toString()))return false;if("https".equals(u.getScheme())||"http".equals(u.getScheme()))try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}return true;}
      @Override public void onReceivedSslError(WebView view,SslErrorHandler handler,android.net.http.SslError error){handler.cancel();}
    });
    web.loadUrl(HOME+"/#"+route(getIntent()));ReminderReceiver.schedule(this);if(newReminderSchedule)root.post(()->requestNotifications());
  }
  String route(Intent intent){String r=intent.getStringExtra("route");return Arrays.asList("home","learn","daily","settings").contains(r)?r:"home";}
  @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);if(web!=null)web.loadUrl(HOME+"/#"+route(intent));}
  @Override protected void onResume(){super.onResume();ReminderReceiver.schedule(this);if(port!=null)send(ReminderReceiver.settings(this));if(updates!=null)updates.check(false,this::updateResult);}
  WebResourceResponse response(String mime,int status,String reason,String text){return new WebResourceResponse(mime,"UTF-8",status,reason,Collections.singletonMap("Cache-Control","no-store"),new ByteArrayInputStream(text.getBytes(StandardCharsets.UTF_8)));}
  WebResourceResponse bundled(String url,String method){
    if(!BundledContent.isHome(url))return response("text/plain",403,"Forbidden","Unavailable");
    if(!"GET".equals(method))return response("text/plain",405,"Method Not Allowed","Unavailable");
    Set<String> available=new HashSet<>(assets);if(updates!=null)available.addAll(updates.paths());
    String file=BundledContent.resolve(url,available);if(file==null)return response("text/plain",404,"Not Found","This page is not included.");
    String mime=file.endsWith(".html")?"text/html":file.endsWith(".js")?"text/javascript":file.endsWith(".css")?"text/css":file.endsWith(".json")||file.endsWith(".webmanifest")?"application/json":file.endsWith(".svg")?"image/svg+xml":file.endsWith(".png")?"image/png":file.endsWith(".jpg")?"image/jpeg":"application/octet-stream";
    try{return new WebResourceResponse(mime,"UTF-8",200,"OK",Collections.singletonMap("X-Content-Type-Options","nosniff"),(updates!=null&&updates.file(file)!=null?new FileInputStream(updates.file(file)):getAssets().open("web/"+file)));}catch(Exception e){return response("text/plain",404,"Not Found","Please reinstall the app.");}
  }
  void bridge(){
    if(!trusted||!BundledContent.isHome(web.getUrl()))return;WebMessagePort[] pair=web.createWebMessageChannel();port=pair[0];
    port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){@Override public void onMessage(WebMessagePort from,WebMessage message){
      if(!trusted||!BundledContent.isHome(web.getUrl()))return;
      try{
        JSONObject data=new JSONObject(message.getData());String action=data.optString("action");
        if(action.equals("getPipTutorStatus"))send(PipTutor.status(MainActivity.this));
        else if(action.equals("configurePipTutor"))PipTutor.configure(MainActivity.this,MainActivity.this::updateResult);
        else if(action.equals("askPip"))PipTutor.ask(MainActivity.this,data.optString("json"),MainActivity.this::updateResult);
        else if(action.equals("checkContentUpdates")&&updates!=null)updates.check(true,MainActivity.this::updateResult);
        else if(action.equals("getContentUpdateStatus")&&updates!=null)send(updates.state());
        else if(action.equals("markContentHealthy")&&updates!=null)updates.healthy();
        else if(action.equals("applyContentUpdate")&&updates!=null&&updates.state().optLong("pendingRevision")>0)recreate();
        else if(action.equals("exportDesignNotes"))exportNotes(data.optString("json"),data.optString("filename"));
        else if(action.equals("getReminderSettings"))send(ReminderReceiver.settings(MainActivity.this));
        else if(action.equals("saveReminderSettings"))saveReminders(new JSONObject(data.optString("json")));
        else if(action.equals("requestNotifications"))requestNotifications();
        else if(action.equals("openNotificationSettings"))startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));
        else if(action.equals("testNotification")){JSONObject out=new JSONObject();out.put("type","notification-test");out.put("sent",ReminderReceiver.notify(MainActivity.this,"lesson",true));send(out);}
        else if(action.equals("setAppearance"))appearance(data.optBoolean("dark"));
        else if(action.equals("syncProgress"))sync(new JSONObject(data.optString("json")));
      }catch(Exception ignored){}
    }});
    String name="pocket-"+UUID.randomUUID();
    String js="(function(){function receive(e){if(e.data!=="+JSONObject.quote(name)+"||!e.ports.length)return;window.removeEventListener('message',receive);var p=e.ports[0];p.onmessage=function(m){try{window.dispatchEvent(new CustomEvent('pocket-aces-native',{detail:JSON.parse(m.data)}));}catch(e){}};function send(a){p.postMessage(JSON.stringify(a));}window.PocketAcesAndroid={getPipTutorStatus:function(){send({action:'getPipTutorStatus'});},configurePipTutor:function(){send({action:'configurePipTutor'});},askPip:function(j){send({action:'askPip',json:j});},checkContentUpdates:function(){send({action:'checkContentUpdates'});},getContentUpdateStatus:function(){send({action:'getContentUpdateStatus'});},markContentHealthy:function(){send({action:'markContentHealthy'});},applyContentUpdate:function(){send({action:'applyContentUpdate'});},exportDesignNotes:function(j,f){send({action:'exportDesignNotes',json:j,filename:f});},getReminderSettings:function(){send({action:'getReminderSettings'});},saveReminderSettings:function(j){send({action:'saveReminderSettings',json:j});},requestNotifications:function(){send({action:'requestNotifications'});},openNotificationSettings:function(){send({action:'openNotificationSettings'});},testNotification:function(){send({action:'testNotification'});},setAppearance:function(d){send({action:'setAppearance',dark:d});},syncProgress:function(j){send({action:'syncProgress',json:j});}};window.dispatchEvent(new Event('pip-native-ready'));}window.addEventListener('message',receive);})();";
    web.evaluateJavascript(js,unused->web.postWebMessage(new WebMessage(name,new WebMessagePort[]{pair[1]}),Uri.parse(HOME)));
  }
  void updateResult(JSONObject result){runOnUiThread(()->{if(!isDestroyed())send(result);});}
  void saveReminders(JSONObject data){
    SharedPreferences p=ReminderReceiver.prefs(this);SharedPreferences.Editor edit=p.edit();boolean newlyEnabled=false;
    for(String kind:new String[]{"lesson","quiz"}){boolean enabled=data.optBoolean(kind+"Reminder",false);newlyEnabled|=enabled&&!p.getBoolean(kind+"Reminder",false);edit.putBoolean(kind+"Reminder",enabled);String time=data.optString(kind+"Time");if(time.matches("([01][0-9]|2[0-3]):[0-5][0-9]"))edit.putString(kind+"Time",time);}
    edit.apply();ReminderReceiver.schedule(this);if(newlyEnabled)requestNotifications();else send(ReminderReceiver.settings(this));
  }
  void requestNotifications(){if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=PackageManager.PERMISSION_GRANTED)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},45);else{ReminderReceiver.schedule(this);send(ReminderReceiver.settings(this));}}
  @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grants){super.onRequestPermissionsResult(code,permissions,grants);if(code==45){ReminderReceiver.schedule(this);send(ReminderReceiver.settings(this));}}
  void sync(JSONObject data){SharedPreferences.Editor edit=ReminderReceiver.prefs(this).edit();for(String kind:new String[]{"lesson","quiz"}){String day=data.optString(kind+"Day");if(day.isEmpty()||day.matches("[0-9]{4}-[0-9]{2}-[0-9]{2}"))edit.putString(kind+"Day",day);edit.putBoolean(kind+"Available",data.optBoolean(kind+"Available",true));}edit.putString("nextTitle",data.optString("nextTitle","Your next lesson is waiting.").substring(0,Math.min(180,data.optString("nextTitle","Your next lesson is waiting.").length()))).apply();ReminderReceiver.syncCompletion(this);ReminderReceiver.schedule(this);}
  void appearance(boolean dark){
    int color=dark?Color.rgb(17,27,23):Color.rgb(248,246,239);ReminderReceiver.prefs(this).edit().putBoolean("dark",dark).apply();if(root!=null)root.setBackgroundColor(color);if(web!=null)web.setBackgroundColor(color);getWindow().setStatusBarColor(color);getWindow().setNavigationBarColor(color);if(Build.VERSION.SDK_INT>=29)getWindow().setNavigationBarContrastEnforced(false);
    if(Build.VERSION.SDK_INT>=30){WindowInsetsController c=getWindow().getInsetsController();if(c!=null)c.setSystemBarsAppearance(dark?0:WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS|WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS|WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);}else{int flags=getWindow().getDecorView().getSystemUiVisibility();int light=View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;getWindow().getDecorView().setSystemUiVisibility(dark?flags&~light:flags|light);}
  }
  void exportNotes(String json,String filename){if(pendingNotes!=null){exportResult(false,false);return;}try{JSONObject parsed=new JSONObject(json);if(json.length()>1500000||!"Pocket Aces".equals(parsed.optString("app"))||parsed.optJSONArray("notes")==null||!filename.matches("pocket-aces-design-notes-[A-Za-z0-9_-]+\\.json"))throw new Exception();pendingNotes=json;startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE,filename),44);}catch(Exception e){pendingNotes=null;exportResult(false,false);}}
  void exportResult(boolean saved,boolean cancelled){try{JSONObject out=new JSONObject();out.put("type","design-export");out.put("saved",saved);out.put("cancelled",cancelled);send(out);}catch(Exception ignored){}}
  @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request==43){if(chooser!=null){chooser.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result,data));chooser=null;}return;}if(request!=44)return;String notes=pendingNotes;pendingNotes=null;if(result!=RESULT_OK||data==null||data.getData()==null){exportResult(false,true);return;}try(OutputStream output=getContentResolver().openOutputStream(data.getData(),"wt")){if(notes==null||output==null)throw new Exception();output.write(notes.getBytes(StandardCharsets.UTF_8));exportResult(true,false);}catch(Exception e){exportResult(false,false);}}
  void send(JSONObject data){if(port!=null&&trusted&&BundledContent.isHome(web.getUrl()))try{port.postMessage(new WebMessage(data.toString()));}catch(Exception ignored){}}
  @Override public void onBackPressed(){if(web!=null&&web.canGoBack())web.goBack();else super.onBackPressed();}
  @Override protected void onDestroy(){if(chooser!=null)chooser.onReceiveValue(null);pendingNotes=null;if(port!=null)port.close();if(web!=null)web.destroy();super.onDestroy();}
}
