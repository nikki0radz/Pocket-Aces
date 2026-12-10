package uk.co.nicole.pocketaces;
import android.app.*;
import android.content.*;
import android.os.Build;
import java.time.*;
import org.json.*;

public class ReminderReceiver extends BroadcastReceiver {
 static final String CHANNEL="pocket-learning-v1",PREFIX="uk.co.nicole.pocketaces.";
 static SharedPreferences prefs(Context c){return c.getSharedPreferences("learning-settings",Context.MODE_PRIVATE);}
 static int code(String kind){return kind.equals("lesson")?501:502;}
 static boolean migrate(Context c){SharedPreferences p=prefs(c);if(p.getInt("scheduleVersion",0)>=3)return false;SharedPreferences.Editor e=p.edit();for(String kind:new String[]{"lesson","quiz"}){String value=p.getString(kind+"Time","");if(value.isEmpty()||value.equals("09:00")||value.equals(kind.equals("lesson")?"18:00":"19:00"))e.putString(kind+"Time",kind.equals("lesson")?"16:00":"17:00");e.putBoolean(kind+"Reminder",true);}e.putInt("scheduleVersion",3).commit();return true;}
 static void channel(Context c){c.getSystemService(NotificationManager.class).createNotificationChannel(new NotificationChannel(CHANNEL,"Daily learning",NotificationManager.IMPORTANCE_DEFAULT));}
 static boolean allowed(Context c){channel(c);NotificationManager n=c.getSystemService(NotificationManager.class);return n.areNotificationsEnabled()&&n.getNotificationChannel(CHANNEL).getImportance()!=NotificationManager.IMPORTANCE_NONE;}
 static PendingIntent action(Context c,String kind,String action,int offset){return PendingIntent.getBroadcast(c,code(kind)+offset,new Intent(c,ReminderReceiver.class).setAction(PREFIX+action).putExtra("kind",kind),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);}
 static boolean needed(Context c,String kind){SharedPreferences p=prefs(c);return p.getBoolean(kind+"Reminder",true)&&p.getBoolean(kind+"Available",kind.equals("lesson"))&&!LocalDate.now().toString().equals(p.getString(kind+"Day",""));}
 static void schedule(Context c){
  SharedPreferences p=prefs(c);AlarmManager alarms=c.getSystemService(AlarmManager.class);
  for(String kind:new String[]{"lesson","quiz"}){
   PendingIntent regular=action(c,kind,"REMIND",0),later=action(c,kind,"SNOOZED",100);alarms.cancel(regular);alarms.cancel(later);
   if(!p.getBoolean(kind+"Reminder",true)||!allowed(c)){c.getSystemService(NotificationManager.class).cancel(code(kind));p.edit().remove(kind+"SnoozeUntil").putBoolean(kind+"Awaiting",false).apply();continue;}
   try{long next=ReminderTime.next(ZonedDateTime.now(),p.getString(kind+"Time",kind.equals("lesson")?"16:00":"17:00")).toInstant().toEpochMilli();alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,next,regular);}catch(Exception ignored){}
   long due=p.getLong(kind+"SnoozeUntil",0);if(due>0&&needed(c,kind))alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,Math.max(due,System.currentTimeMillis()+1000),later);
  }
 }
 static void syncCompletion(Context c){for(String kind:new String[]{"lesson","quiz"})if(!needed(c,kind)){c.getSystemService(NotificationManager.class).cancel(code(kind));c.getSystemService(AlarmManager.class).cancel(action(c,kind,"SNOOZED",100));prefs(c).edit().remove(kind+"SnoozeUntil").putBoolean(kind+"Awaiting",false).apply();}}
 static void snooze(Context c,String kind){c.getSystemService(NotificationManager.class).cancel(code(kind));if(needed(c,kind)){prefs(c).edit().putLong(kind+"SnoozeUntil",ReminderTime.snooze(System.currentTimeMillis())).putBoolean(kind+"Awaiting",false).apply();}schedule(c);}
 static boolean notify(Context c,String kind,boolean test){
  if(!allowed(c))return false;SharedPreferences p=prefs(c);
  String title=test?"Pip’s test notification":kind.equals("lesson")?"One small poker lesson?":"Your visual poker challenge";
  String text=test?"You’re all set. Pip can send learning reminders.":kind.equals("lesson")?p.getString("nextTitle","Your next lesson is waiting."):"5–10 questions on skills you’ve passed. Do it now, or snooze for 2 hours.";
  Intent open=new Intent(c,MainActivity.class).putExtra("route",test?"settings":kind.equals("lesson")?"learn":"daily").addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
  PendingIntent tap=PendingIntent.getActivity(c,test?503:code(kind),open,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
  Notification.Builder builder=new Notification.Builder(c,CHANNEL).setSmallIcon(R.drawable.notification_card).setContentTitle(title).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(tap).setAutoCancel(test).setCategory(Notification.CATEGORY_REMINDER).setVisibility(Notification.VISIBILITY_PRIVATE).setOnlyAlertOnce(true);
  if(!test)builder.setOngoing(true).setDeleteIntent(action(c,kind,"SNOOZE",200)).addAction(new Notification.Action.Builder(null,kind.equals("lesson")?"Do lesson now":"Do quiz now",tap).build()).addAction(new Notification.Action.Builder(null,"Snooze 2 hours",action(c,kind,"SNOOZE",200)).build());
  Notification notification=builder.build();if(!test)notification.flags|=Notification.FLAG_NO_CLEAR;
  try{c.getSystemService(NotificationManager.class).notify(test?503:code(kind),notification);if(!test)p.edit().putBoolean(kind+"Awaiting",true).apply();return true;}catch(SecurityException e){return false;}
 }
 @Override public void onReceive(Context c,Intent intent){
  migrate(c);String kind=intent.getStringExtra("kind"),action=intent.getAction();boolean valid="lesson".equals(kind)||"quiz".equals(kind);
  if(valid&&(PREFIX+"SNOOZE").equals(action)){snooze(c,kind);return;}
  if(valid&&(PREFIX+"SNOOZED").equals(action)){long due=prefs(c).getLong(kind+"SnoozeUntil",0);if(due>0&&due<=System.currentTimeMillis()+1000){prefs(c).edit().remove(kind+"SnoozeUntil").apply();if(needed(c,kind))notify(c,kind,false);}schedule(c);return;}
  if(valid&&(PREFIX+"REMIND").equals(action)){
   SharedPreferences p=prefs(c);String day=LocalDate.now().toString();if(ReminderTime.shouldRemind(p.getBoolean(kind+"Reminder",true),p.getBoolean(kind+"Available",kind.equals("lesson")),p.getString(kind+"Day",""),p.getString(kind+"SentDay",""),day)&&p.getLong(kind+"SnoozeUntil",0)<=System.currentTimeMillis())if(notify(c,kind,false))p.edit().putString(kind+"SentDay",day).apply();
  }
  syncCompletion(c);schedule(c);
 }
 static JSONObject settings(Context c){JSONObject out=new JSONObject();SharedPreferences p=prefs(c);try{out.put("type","reminder-settings");out.put("allowed",allowed(c));out.put("scheduleVersion",3);for(String kind:new String[]{"lesson","quiz"}){out.put(kind+"Reminder",p.getBoolean(kind+"Reminder",true));out.put(kind+"Time",p.getString(kind+"Time",kind.equals("lesson")?"16:00":"17:00"));out.put(kind+"SnoozeUntil",p.getLong(kind+"SnoozeUntil",0));}}catch(Exception ignored){}return out;}
}
