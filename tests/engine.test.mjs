import test from 'node:test';import assert from 'node:assert/strict';
import {lessons} from '../data.js';
import {emptyState,normalizeState,canOpen,markRead,recordAnswer,nextQuestion,dailyQuestion,currentIndex,localDay,recordCheckpoint} from '../engine.js';
import {stages,checkpointQuestion,stageReady,nextTask} from '../stages.js';
const taught=(s,l)=>l.pages.forEach((_,i)=>markRead(s,l,i));
test('lessons teach before testing and future lessons stay locked',()=>{const s=emptyState(),l=lessons[0];assert.equal(canOpen(s,0),true);assert.equal(canOpen(s,1),false);assert.equal(dailyQuestion(s),null);assert.equal(recordAnswer(s,l,l.concepts[0].id,true),false);assert.deepEqual(s.mastery,{});markRead(s,l,1);assert.equal(s.seen[l.id],undefined);taught(s,l);assert.equal(dailyQuestion(s).lesson.id,l.id);});
test('a mistake gives a fresh example and mastery requires every idea',()=>{const s=emptyState(),l=lessons[0];taught(s,l);const a=nextQuestion(s,l);recordAnswer(s,l,a.conceptId,false);const b=nextQuestion(s,l);assert.equal(a.conceptId,b.conceptId);assert.notEqual(a.prompt,b.prompt);recordAnswer(s,l,b.conceptId,true);const c=nextQuestion(s,l);assert.notEqual(c.conceptId,b.conceptId);assert.equal(recordAnswer(s,l,c.conceptId,true),true);assert.equal(canOpen(s,1),true);assert.equal(Object.keys(s.rewards).length,0);});
test('stage gates cannot be skipped; checkpoints retry mistakes and retain saved mastery',()=>{
 const s=emptyState();for(const stage of stages){
  for(const id of stage.lessonIds){const l=lessons.find(l=>l.id===id);taught(s,l);for(const c of l.concepts)recordAnswer(s,l,c.id,true);}
  assert.equal(stageReady(s,stage),true);assert.equal(nextTask(s).kind,'checkpoint');
  const nextLesson=lessons.findIndex(l=>!s.completed.includes(l.id));if(nextLesson>=0)assert.equal(canOpen(s,nextLesson),false);
  const a=checkpointQuestion(s,stage);recordCheckpoint(s,stage,a.id,false);const b=checkpointQuestion(s,stage);assert.equal(a.id,b.id);assert.notEqual(a.prompt,b.prompt);recordCheckpoint(s,stage,b.id,true);
  const restored=normalizeState(JSON.parse(JSON.stringify(s)));assert.ok(restored.checkpointMastery[stage.id].includes(a.id));
  for(const c of stage.checks)recordCheckpoint(s,stage,c.id,true);
  assert.ok(s.stagePassed.includes(stage.id));if(nextLesson>=0)assert.equal(canOpen(s,nextLesson),true);
 }
 assert.equal(currentIndex(s),lessons.length);assert.equal(nextTask(s).kind,'done');assert.equal(Object.keys(s.rewards).length,stages.length);
});
test('daily quiz uses only taught topics and remains available after all stages',()=>{
 const s=emptyState();taught(s,lessons[0]);for(const day of ['2026-12-09','2026-12-10'])assert.equal(dailyQuestion(s,day).lesson.id,'deck');
 const legacy=normalizeState({version:1,completed:lessons.map(l=>l.id)});assert.ok(dailyQuestion(legacy));assert.equal(dailyQuestion(legacy,'2026-12-09').key,'2026-12-09:quiz');
});
test('migration preserves completed lessons and rejects forged checkpoint passes',()=>{
 const s=emptyState();taught(s,lessons[0]);recordAnswer(s,lessons[0],'count',true);const restored=normalizeState(JSON.parse(JSON.stringify(s)));assert.deepEqual(restored.mastery.deck,['count']);
 assert.deepEqual(normalizeState({version:1,completed:['red','black']}).completed,[]);assert.deepEqual(normalizeState(null),emptyState());
 const fake=normalizeState({version:1,completed:lessons.map(l=>l.id),stagePassed:['cards','table','actions'],checkpointMastery:{}});assert.deepEqual(fake.stagePassed,[]);
});
test('all teaching and checkpoint variants have valid choices and alternate wording',()=>{for(const l of lessons){assert.ok(l.pages.length);for(const c of l.concepts){assert.ok(c.variants.length>=2);for(const q of c.variants)assert.ok(q.options[q.answer]);}}for(const stage of stages){assert.equal(stage.checks.length,5);for(const q of stage.checks){assert.ok(q.options[q.answer]);assert.ok(q.alternate[1][q.alternate[2]]);assert.notEqual(q.prompt,q.alternate[0]);}}});
test('local dates follow the device calendar',()=>assert.equal(localDay(new Date(2026,11,9,0,1)),'2026-12-09'));
