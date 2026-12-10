package uk.co.nicole.pocketaces;
import android.app.*;
import android.content.*;
import android.os.Build;
import android.security.keystore.*;
import android.text.*;
import android.widget.*;
import android.view.WindowManager;
import java.io.*;
import java.net.*;
import javax.net.ssl.HttpsURLConnection;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import java.util.Base64;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicBoolean;
import java.time.LocalDate;
import org.json.*;

/** The user key stays in encrypted native storage; it never enters JavaScript or source. */
public final class PipTutor {
 static final String ALIAS="pocket-aces-tutor-v1";static final ExecutorService EXEC=Executors.newSingleThreadExecutor();static final AtomicBoolean BUSY=new AtomicBoolean(false);
 static android.content.SharedPreferences prefs(Context c){return c.getSharedPreferences("pip-tutor-private",Context.MODE_PRIVATE);}
 static SecretKey key()throws Exception{KeyStore ks=KeyStore.getInstance("AndroidKeyStore");ks.load(null);if(!ks.containsAlias(ALIAS)){KeyGenerator gen=KeyGenerator.getInstance("AES","AndroidKeyStore");gen.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build());gen.generateKey();}return (SecretKey)ks.getKey(ALIAS,null);}
 static void save(Context c,String value)throws Exception{Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");cipher.init(Cipher.ENCRYPT_MODE,key());String iv=Base64.getEncoder().encodeToString(cipher.getIV()),data=Base64.getEncoder().encodeToString(cipher.doFinal(value.getBytes(StandardCharsets.UTF_8)));prefs(c).edit().putString("iv",iv).putString("ciphertext",data).commit();}
 static String secret(Context c)throws Exception{if(!prefs(c).contains("ciphertext"))return "";Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");cipher.init(Cipher.DECRYPT_MODE,key(),new GCMParameterSpec(128,Base64.getDecoder().decode(prefs(c).getString("iv",""))));return new String(cipher.doFinal(Base64.getDecoder().decode(prefs(c).getString("ciphertext",""))),StandardCharsets.UTF_8);}
 public static JSONObject status(Context c){JSONObject out=new JSONObject();try{out.put("type","pip-tutor-status");out.put("connected",!secret(c).isEmpty());}catch(Exception ignored){}return out;}
 public interface Listener{void result(JSONObject value);}
 public static void configure(Activity activity,Listener listener){
  EditText input=new EditText(activity);input.setInputType(android.text.InputType.TYPE_CLASS_TEXT|android.text.InputType.TYPE_TEXT_VARIATION_PASSWORD);input.setHint("Paste your OpenAI API key");input.setFilters(new InputFilter[]{new InputFilter.LengthFilter(600)});input.setSaveEnabled(false);if(Build.VERSION.SDK_INT>=26)input.setImportantForAutofill(android.view.View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
  LinearLayout layout=new LinearLayout(activity);layout.setOrientation(LinearLayout.VERTICAL);int p=(int)(20*activity.getResources().getDisplayMetrics().density);layout.setPadding(p,p,p,p);TextView note=new TextView(activity);note.setText("Paste a key from OpenAI’s secure setup. It is encrypted on this phone and is never saved in lesson notes. Questions use your OpenAI API billing; lessons and quizzes remain free of API calls.");layout.addView(note);layout.addView(input);
  AlertDialog dialog=new AlertDialog.Builder(activity).setTitle("Connect Ask Pip").setView(layout).setNegativeButton("Cancel",null).setNeutralButton("Remove connection",(d,w)->{prefs(activity).edit().remove("iv").remove("ciphertext").apply();listener.result(status(activity));}).setPositiveButton("Save",null).create();
  dialog.setOnShowListener(d->dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v->{String value=input.getText().toString().trim();if(!value.startsWith("sk-")||value.length()<20){input.setError("Use an OpenAI API key, not a password.");return;}try{save(activity,value);input.setText("");dialog.dismiss();listener.result(status(activity));}catch(Exception e){input.setError("Secure storage is unavailable. The key was not saved.");}}));dialog.show();if(dialog.getWindow()!=null)dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
 }
 static byte[] read(InputStream in)throws Exception{ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(out.size()+n>131072)throw new IOException();out.write(b,0,n);}return out.toByteArray();}
 public static void ask(Context c,String request,Listener listener){
  final JSONObject envelope;final String id;try{if(request.length()>20000)throw new Exception();envelope=new JSONObject(request);id=envelope.getString("requestId");if(!id.matches("[0-9]{1,20}"))throw new Exception();}catch(Exception e){return;}
  if(!BUSY.compareAndSet(false,true)){reply(listener,id,null,"Pip is still answering the previous question.");return;}
  EXEC.execute(()->{HttpsURLConnection connection=null;try{
   String apiKey=secret(c);if(apiKey.isEmpty()){reply(listener,id,null,"Connect Ask Pip in Settings first. Lessons and quizzes still work without it.");return;}
   android.content.SharedPreferences p=prefs(c);String day=LocalDate.now().toString();int used=day.equals(p.getString("day",""))?p.getInt("used",0):0;long last=p.getLong("last",0);if(System.currentTimeMillis()-last<3000||used>=150){reply(listener,id,null,"Take a short pause. Pip limits repeated requests to control API use.");return;}
   JSONObject body=envelope.getJSONObject("body");body.put("model","gpt-5.4-mini");body.put("store",false);body.put("max_output_tokens",700);body.put("reasoning",new JSONObject().put("effort","none"));if(body.has("tools")||body.has("previous_response_id")||body.getJSONArray("input").length()>7)throw new Exception();
   p.edit().putString("day",day).putInt("used",used+1).putLong("last",System.currentTimeMillis()).apply();
   connection=(HttpsURLConnection)new URL("https://api.openai.com/v1/responses").openConnection();connection.setInstanceFollowRedirects(false);connection.setRequestMethod("POST");connection.setConnectTimeout(10000);connection.setReadTimeout(30000);connection.setDoOutput(true);connection.setRequestProperty("Authorization","Bearer "+apiKey);connection.setRequestProperty("Content-Type","application/json");byte[] payload=body.toString().getBytes(StandardCharsets.UTF_8);connection.setFixedLengthStreamingMode(payload.length);try(OutputStream out=connection.getOutputStream()){out.write(payload);}
   int code=connection.getResponseCode();if(code!=200){reply(listener,id,null,code==401||code==403?"The API key was not accepted. Update the AI connection in Settings.":code==429?"OpenAI’s usage or billing limit was reached. Check your OpenAI account.":"Pip couldn’t get a reply. Your lesson is saved; try again later.");return;}
   JSONObject response;try(InputStream in=connection.getInputStream()){response=new JSONObject(new String(read(in),StandardCharsets.UTF_8));}if(!"completed".equals(response.optString("status")))throw new IOException();StringBuilder answer=new StringBuilder();JSONArray output=response.optJSONArray("output");if(output!=null)for(int i=0;i<output.length();i++){JSONArray content=output.getJSONObject(i).optJSONArray("content");if(content!=null)for(int j=0;j<content.length();j++){JSONObject part=content.getJSONObject(j);if("output_text".equals(part.optString("type")))answer.append(part.optString("text"));}}if(answer.length()==0)throw new IOException();reply(listener,id,answer.toString().substring(0,Math.min(5000,answer.length())),null);
  }catch(Exception e){reply(listener,id,null,"Pip couldn’t connect. Check your connection and try again; the lesson stays saved.");}finally{if(connection!=null)connection.disconnect();BUSY.set(false);}});
 }
 static void reply(Listener listener,String id,String answer,String error){JSONObject out=new JSONObject();try{out.put("type","pip-answer");out.put("requestId",id);if(error!=null)out.put("error",error);else out.put("answer",answer);}catch(Exception ignored){}listener.result(out);}
}
