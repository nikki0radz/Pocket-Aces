package uk.co.nicole.pocketaces;
import java.time.*;
public final class ReminderTime {
  public static long snooze(long now){return now+2L*60*60*1000;}
  public static boolean shouldRemind(boolean enabled,boolean available,String completedDay,String sentDay,String today){
    return enabled&&available&&!today.equals(completedDay)&&!today.equals(sentDay);
  }
  public static ZonedDateTime next(ZonedDateTime now,String value){
    LocalTime time=LocalTime.parse(value);
    ZonedDateTime next=ZonedDateTime.of(now.toLocalDate(),time,now.getZone());
    if(!next.isAfter(now))next=ZonedDateTime.of(now.toLocalDate().plusDays(1),time,now.getZone());
    return next;
  }
}
