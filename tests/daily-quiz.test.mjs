import test from 'node:test';import assert from 'node:assert/strict';
import {emptyState,normalizeState,markRead,localDay} from '../engine.js';import {lessons} from '../data.js';import {stages} from '../stages.js';
import {dailyBank,createDailyRun,ensureDailyRun,dailyRunQuestion,recordDaily,dailyDone} from '../daily-quiz.js';
function ready(){const s=emptyState();lessons[0].pages.forEach((_,i)=>markRead(s,lessons[0],i));return s;}
test('early learners get five or ten distinct taught questions, never a one-question quiz',()=>{
 const s=ready();for(const length of [5,10]){const r=createDailyRun(s,'2026-12-09',length);assert.equal(r.questionIds.length,length);assert.equal(new Set(r.questionIds).size,length);assert.ok(r.questionIds.every(id=>id.startsWith('deck:')));}
 assert.equal(createDailyRun(emptyState(),'2026-12-09',5),null);assert.ok(dailyBank(s).every(q=>q.lessonId==='deck'));
});
test('a wrong answer changes the example and keeps the current question unpassed',()=>{
 const s=ready(),run=ensureDailyRun(s,'2026-12-09',5),q=dailyRunQuestion(s,run);recordDaily(s,run,q,(q.answer+1)%q.options.length);const retry=dailyRunQuestion(s,run);assert.equal(retry.runQuestionId,q.runQuestionId);assert.notEqual(retry.prompt,q.prompt);assert.equal(run.passed.length,0);assert.equal(dailyDone(s,run.day),false);
});
test('quiz progress resumes after reload and only the final correct answer completes the day',()=>{
 let s=ready(),run=ensureDailyRun(s,'2026-12-09',10);for(let i=0;i<4;i++){const q=dailyRunQuestion(s,run);recordDaily(s,run,q,q.answer);}assert.equal(s.lastQuizDay,'');
 s=normalizeState(JSON.parse(JSON.stringify(s)));run=ensureDailyRun(s,'2026-12-09',5);assert.equal(run.questionIds.length,10);assert.equal(run.passed.length,4);
 while(!dailyDone(s,run.day)){const q=dailyRunQuestion(s,run);recordDaily(s,run,q,q.answer);}assert.equal(s.lastQuizDay,'2026-12-09');assert.equal(dailyRunQuestion(s,run),null);assert.equal(Object.keys(s.rewards).length,0);assert.equal(ensureDailyRun(s,'2026-12-10',5).passed.length,0);
});
test('the expanded foundation has real lessons and checkpoints for every map stage',()=>{
 assert.equal(stages.length,12);assert.equal(lessons.length,29);const ids=stages.flatMap(s=>s.lessonIds);assert.equal(new Set(ids).size,lessons.length);
 for(const stage of stages){assert.equal(stage.checks.length,5);for(const id of stage.lessonIds){const lesson=lessons.find(l=>l.id===id);assert.ok(lesson.pages.length>=2);assert.ok(lesson.concepts.length>=2);}}
});
test('newer lessons and rewards survive a temporary fallback to older content',()=>{
 const s=normalizeState({version:1,rewardPolicy:2,completed:[...lessons.map(l=>l.id),'future-lesson'],seen:{'future-lesson':2},mastery:{'future-lesson':['idea1']},rewards:{'future-lesson':'9♠'}});
 assert.ok(s.future.completed.includes('future-lesson'));assert.equal(s.rewards['future-lesson'],'9♠');
 const again=normalizeState(JSON.parse(JSON.stringify(s)));assert.ok(again.future.completed.includes('future-lesson'));assert.equal(again.rewards['future-lesson'],'9♠');
});
