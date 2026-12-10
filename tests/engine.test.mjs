import test from 'node:test';import assert from 'node:assert/strict';
import {lessons} from '../data.js';import {stages,stageReady,nextTask} from '../stages.js';
import {emptyState,normalizeState,canOpen,markRead,recordAnswer,nextQuestion,dailyQuestion,currentIndex,localDay,recordCheckpoint} from '../engine.js';
const pass=(s,l)=>l.pages.forEach((_,i)=>{markRead(s,l,i);recordAnswer(s,l,l.concepts[i].id,true);});
test('every idea must be taught and passed before the next page or lesson',()=>{
 const s=emptyState(),l=lessons[0];assert.equal(canOpen(s,0),true);assert.equal(canOpen(s,1),false);assert.equal(dailyQuestion(s),null);assert.equal(recordAnswer(s,l,l.concepts[0].id,true),false);
 markRead(s,l,1);assert.equal(s.seen[l.id],undefined);markRead(s,l,0);markRead(s,l,1);assert.equal(s.seen[l.id],1);assert.equal(recordAnswer(s,l,l.concepts[1].id,true),false);assert.equal(dailyQuestion(s),null);
 recordAnswer(s,l,l.concepts[0].id,true);markRead(s,l,1);assert.equal(s.seen[l.id],2);recordAnswer(s,l,l.concepts[1].id,true);assert.equal(canOpen(s,1),true);assert.equal(dailyQuestion(s).lesson.id,l.id);
});
test('mistakes keep the current skill unpassed and give a differently worded example',()=>{const s=emptyState(),l=lessons[0];markRead(s,l,0);const a=nextQuestion(s,l);recordAnswer(s,l,a.conceptId,false);const b=nextQuestion(s,l);assert.equal(a.conceptId,b.conceptId);assert.notEqual(a.prompt,b.prompt);recordAnswer(s,l,b.conceptId,true);assert.equal(nextQuestion(s,l),null);assert.equal(s.completed.length,0);markRead(s,l,1);assert.notEqual(nextQuestion(s,l).conceptId,a.conceptId);});
test('all 76 lessons, 153 micro-checks and 21 checkpoints preserve progress on reload',()=>{
 let s=emptyState();for(const stage of stages){for(const id of stage.lessonIds)pass(s,lessons.find(l=>l.id===id));assert.equal(stageReady(s,stage),true);assert.equal(nextTask(s).kind,'checkpoint');const next=lessons.findIndex(l=>!s.completed.includes(l.id));if(next>=0)assert.equal(canOpen(s,next),false);for(const q of stage.checks)recordCheckpoint(s,stage,q.id,true);s=normalizeState(JSON.parse(JSON.stringify(s)));assert.ok(s.stagePassed.includes(stage.id));if(next>=0)assert.equal(canOpen(s,next),true);}assert.equal(currentIndex(s),76);assert.equal(nextTask(s).kind,'done');assert.equal(Object.keys(s.rewards).length,20);
});
test('migration keeps completed basics and historical cards but reopens rewritten advanced material',()=>{const s=normalizeState({version:1,rewardPolicy:2,completed:['deck','red','black','read','ranks','pair','table','streets'],stagePassed:['cards'],checkpointMastery:{},rewards:{'stage:cards':'9♣'}});assert.deepEqual(s.completed,['deck','red','black','read','ranks']);assert.equal(s.rewards['stage:cards'],'9♣');assert.ok(s.future.completed.includes('streets'));assert.equal(s.stagePassed[0],stages[0].id);assert.equal(nextTask(s).lesson.id,'five-card-hand');assert.deepEqual(normalizeState(null),emptyState());});
test('in-progress micro mastery survives reload without granting future pages',()=>{const s=emptyState(),l=lessons[0];markRead(s,l,0);recordAnswer(s,l,l.concepts[0].id,true);const r=normalizeState(JSON.parse(JSON.stringify(s)));assert.equal(r.seen.deck,1);assert.deepEqual(r.mastery.deck,['count']);assert.equal(r.completed.length,0);assert.equal(canOpen(r,1),false);});
test('curriculum dependencies always point backward, every lesson has one check per page',()=>{for(let i=0;i<lessons.length;i++){const l=lessons[i];assert.equal(l.pages.length,l.concepts.length);for(const prerequisite of l.prerequisites)assert.ok(lessons.findIndex(x=>x.id===prerequisite)<i);for(const c of l.concepts){assert.ok(c.variants.length>=2);for(const q of c.variants)assert.ok(q.options[q.answer]);}}for(const st of stages)assert.equal(st.checks.length,5);});
test('local dates use the device calendar',()=>assert.equal(localDay(new Date(2026,11,10,0,1)),'2026-12-10'));

test('lesson text and answer choices do not name future poker jargon',()=>{
 const terms=new Map();lessons.forEach((l,i)=>(l.introduces||[]).forEach(t=>{if(!terms.has(t.toLowerCase()))terms.set(t.toLowerCase(),{i,id:l.id});}));
 // Common English words such as “out” and “check” need semantic review instead.
 const generic=new Set(['out','outs','hand','button','position','check','call','raise','fold','bet','draw','range','tie','split','pot','stack','turn']);
 for(let i=5;i<lessons.length;i++){
  const l=lessons[i],texts=[...l.pages.flatMap(p=>[p.text,p.hint]),...l.concepts.flatMap(c=>c.variants.flatMap(q=>[q.prompt,...q.options,q.explanation]))];
  for(const [term,definition]of terms){if(definition.i<=i||generic.has(term)||term.length<4)continue;const rx=new RegExp('\\b'+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'s?\\b','i');assert.ok(!texts.some(t=>rx.test(t.replace(/pre-flop/gi,'opening-round'))),l.id+' uses future term '+term+' from '+definition.id);}
 }
});

test('new course progress survives an older-content fallback that loses the version marker',()=>{
 let s=emptyState();for(const stage of stages.slice(0,2)){for(const id of stage.lessonIds)pass(s,lessons.find(l=>l.id===id));for(const q of stage.checks)recordCheckpoint(s,stage,q.id,true);}
 const saved=JSON.parse(JSON.stringify(s));delete saved.courseVersion;saved.future={completed:saved.completed.slice(5),stagePassed:saved.stagePassed,seen:saved.seen,mastery:saved.mastery,rewards:saved.rewards,checkpointMastery:saved.checkpointMastery};saved.completed=saved.completed.slice(0,5);saved.stagePassed=[];saved.seen={};saved.mastery={};saved.checkpointMastery={};saved.rewards={};
 const r=normalizeState(saved);assert.equal(r.completed.length,8);assert.equal(r.stagePassed.length,2);assert.equal(Object.keys(r.rewards).length,1);
});
