import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../data.js';
import {emptyState,normalizeState,markRead,recordAnswer,recordCheckpoint} from '../engine.js';
import {fullDeck,collectedCards,awardCard} from '../collection.js';
import {stages} from '../stages.js';
function finishLesson(s,id){const l=lessons.find(l=>l.id===id);l.pages.forEach((_,i)=>{markRead(s,l,i);recordAnswer(s,l,l.concepts[i].id,true);});}
test('short lessons do not grant cards; a fully mastered stage grants exactly one',()=>{
 const s=emptyState();for(const id of stages[0].lessonIds)finishLesson(s,id);for(const q of stages[0].checks)recordCheckpoint(s,stages[0],q.id,true);assert.equal(collectedCards(s).length,0);const stage=stages[1];for(const id of stage.lessonIds){finishLesson(s,id);assert.equal(collectedCards(s).length,0);}
 assert.equal(recordCheckpoint(s,stage,stage.checks[0].id,false),null);assert.equal(collectedCards(s).length,0);
 for(const c of stage.checks)recordCheckpoint(s,stage,c.id,true);
 assert.equal(collectedCards(s).length,1);const earned=collectedCards(s);
 assert.ok(/^([2-9]|10)[♥♦♣♠]$/.test(earned[0].card));
 for(const c of stage.checks)recordCheckpoint(s,stage,c.id,true);
 finishLesson(s,'deck');assert.deepEqual(collectedCards(s),earned);
 assert.deepEqual(collectedCards(normalizeState(JSON.parse(JSON.stringify(s)))),earned);
});
test('random draws cover all 52 cards without duplicates and never redraw a saved milestone',()=>{
 assert.equal(new Set(fullDeck).size,52);const s=emptyState();let index=0;const rng=()=>[0,.999999,.25,.7][index++%4];
 const first=awardCard(s,'first',rng);assert.ok(/^([2-9]|10)[♥♦♣♠]$/.test(first));assert.equal(awardCard(s,'first',()=>.9),first);
 for(let i=1;i<52;i++)assert.ok(fullDeck.includes(awardCard(s,'milestone-'+i,rng)));
 assert.equal(new Set(Object.values(s.rewards)).size,52);assert.equal(awardCard(s,'extra',rng),null);
 assert.notEqual(awardCard(emptyState(),'first',()=>0),awardCard(emptyState(),'first',()=>.99));
});
test('legacy cards survive, but new milestone saves never invent rewards for easy lessons',()=>{
 const old=normalizeState({version:1,completed:['deck','red']});assert.deepEqual(collectedCards(old).map(r=>r.card),['A♠','A♥']);
 const custom=normalizeState({version:1,completed:['deck','red'],rewards:{deck:'7♥',red:'Q♣'}});assert.deepEqual(collectedCards(custom).map(r=>r.card),['7♥','Q♣']);
 const current=normalizeState({version:1,rewardPolicy:2,completed:['deck','red'],rewards:{}});assert.equal(collectedCards(current).length,0);
 assert.equal(collectedCards(normalizeState(JSON.parse(JSON.stringify(current)))).length,0);
 current.daily['2026-12-09:quiz']=true;assert.equal(collectedCards(current).length,0);
});
