import test from 'node:test';import assert from 'node:assert/strict';import {mkdtemp,writeFile,rm} from 'node:fs/promises';import {join} from 'node:path';import {tmpdir} from 'node:os';import {spawnSync} from 'node:child_process';
test('Android reminders follow local days through midnight, time-zone changes and daylight saving, and skip completed tasks',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'pocket-reminders-'));
 try{const harness=join(dir,'ReminderCheck.java');await writeFile(harness,`import uk.co.nicole.pocketaces.ReminderTime;import java.time.*;
public class ReminderCheck {public static void main(String[] args){
 ZonedDateTime now=ZonedDateTime.parse("2026-12-09T19:00:00Z[Europe/London]");
 if(!ReminderTime.next(now,"18:00").toLocalDate().equals(LocalDate.of(2026,12,10)))throw new AssertionError("tomorrow");
 if(ReminderTime.next(now,"20:00").getHour()!=20)throw new AssertionError("today");
 ZonedDateTime spring=ZonedDateTime.parse("2027-03-27T20:00:00Z[Europe/London]");
 ZonedDateTime next=ReminderTime.next(spring,"18:00");if(next.getHour()!=18||next.getOffset().getTotalSeconds()!=3600)throw new AssertionError("DST");
 ZonedDateTime switched=now.withZoneSameInstant(ZoneId.of("Asia/Tokyo"));if(ReminderTime.next(switched,"18:00").getHour()!=18)throw new AssertionError("zone");
 long t=now.toInstant().toEpochMilli();if(ReminderTime.snooze(t)-t!=7200000L)throw new AssertionError("two hour snooze");
 String day="2026-12-09";
 if(!ReminderTime.shouldRemind(true,true,"","",day))throw new AssertionError("enabled");
 if(ReminderTime.shouldRemind(false,true,"","",day)||ReminderTime.shouldRemind(true,false,"","",day)||ReminderTime.shouldRemind(true,true,day,"",day)||ReminderTime.shouldRemind(true,true,"",day,day))throw new AssertionError("suppression");
 }} `);
 const source=new URL('../android/src/uk/co/nicole/pocketaces/ReminderTime.java',import.meta.url).pathname;
 const c=spawnSync('java',['-m','jdk.compiler/com.sun.tools.javac.Main','-d',dir,source,harness],{encoding:'utf8'});assert.equal(c.status,0,c.stderr);
 const r=spawnSync('java',['-cp',dir,'ReminderCheck'],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);
 }finally{await rm(dir,{recursive:true,force:true});}
});
