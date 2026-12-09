package uk.co.nicole.pocketaces;
import android.app.*;
import android.content.*;
import android.os.Build;
import java.time.*;
import org.json.*;

public class ReminderReceiver extends BroadcastReceiver {
  static final String CHANNEL="pocket-learning-v1";
  static SharedPreferences prefs(Context c){return c.getSharedPreferences("learning-settings",Context.MODE_PRIVATE);}
  static void channel(Context c){c.getSystemService(NotificationManager.class).createNotificationChannel(new NotificationChannel(CHANNEL,"Daily learning",NotificationManager.IMPORTANCE_DEFAULT));}
  static boolean allowed(Context c){
    channel(c);NotificationManager n=c.getSystemService(NotificationManager.class);
    return n.areNotificationsEnabled()&&n.getNotificationChannel(CHANNEL).getImportance()!=NotificationManager.IMPORTANCE_NONE;
  }
  static PendingIntent alarmIntent(Context c,String kind){return PendingIntent.getBroadcast(c,kind.equals("lesson")?501:502,new Intent(c,ReminderReceiver.class).setAction("uk.co.nicole.pocketaces.REMIND").putExtra("kind",kind),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);}
  static void schedule(Context c){
    SharedPreferences p=prefs(c);AlarmManager alarms=c.getSystemService(AlarmManager.class);
    for(String kind:new String[]{"lesson","quiz"}){
      PendingIntent intent=alarmIntent(c,kind);alarms.cancel(intent);
      if(p.getBoolean(kind+"Reminder",false)&&allowed(c)){
        String time=p.getString(kind+"Time",kind.equals("lesson")?"18:00":"19:00");
        try{long next=ReminderTime.next(ZonedDateTime.now(),time).toInstant().toEpochMilli();alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,next,intent);}catch(Exception ignored){}
      }
    }
  }
  static boolean notify(Context c,String kind,boolean test){
    if(!allowed(c))return false;SharedPreferences p=prefs(c);
    String title=test?"Pip’s test notification":kind.equals("lesson")?"Your lesson of the day":"Your quiz of the day";
    String text=test?"You’re all set. Pip can send learning reminders.":kind.equals("lesson")?p.getString("nextTitle","Your next lesson is waiting."):"One little question from what you’ve learned. No timer, no rush.";
    Intent open=new Intent(c,MainActivity.class).putExtra("route",test?"settings":kind.equals("lesson")?"learn":"daily").addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
    PendingIntent tap=PendingIntent.getActivity(c,test?503:kind.equals("lesson")?501:502,open,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
    Notification notification=new Notification.Builder(c,CHANNEL).setSmallIcon(uk.co.nicole.pocketaces.R.drawable.notification_card).setContentTitle(title).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(tap).setAutoCancel(true).setCategory(Notification.CATEGORY_REMINDER).setVisibility(Notification.VISIBILITY_PRIVATE).build();
    try{c.getSystemService(NotificationManager.class).notify(test?503:kind.equals("lesson")?501:502,notification);return true;}catch(SecurityException e){return false;}
  }
  @Override public void onReceive(Context c,Intent intent){
    String kind=intent.getStringExtra("kind");
    if("uk.co.nicole.pocketaces.REMIND".equals(intent.getAction())&&("lesson".equals(kind)||"quiz".equals(kind))){
      SharedPreferences p=prefs(c);String day=LocalDate.now().toString();
      boolean available=p.getBoolean(kind+"Available",true);
      if(ReminderTime.shouldRemind(p.getBoolean(kind+"Reminder",false),available,p.getString(kind+"Day",""),p.getString(kind+"SentDay",""),day)){if(notify(c,kind,false))p.edit().putString(kind+"SentDay",day).apply();}
    }
    schedule(c);
  }
  static JSONObject settings(Context c){
    JSONObject out=new JSONObject();SharedPreferences p=prefs(c);
    try{out.put("type","reminder-settings");out.put("allowed",allowed(c));for(String kind:new String[]{"lesson","quiz"}){out.put(kind+"Reminder",p.getBoolean(kind+"Reminder",false));out.put(kind+"Time",p.getString(kind+"Time",kind.equals("lesson")?"18:00":"19:00"));}}catch(Exception ignored){}
    return out;
  }
}
