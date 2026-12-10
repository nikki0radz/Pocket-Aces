import test from 'node:test';import assert from 'node:assert/strict';
import {evaluateFive,bestHand,compareScores,makeCategory,randomSeed,visualChallenge} from '../poker.js';
test('exact ranking handles wheel, ties, all kickers, shared boards and both triples',()=>{
 const a=evaluateFive(['A♥','2♣','3♦','4♠','5♥']),b=evaluateFive(['2♥','3♣','4♦','5♠','6♥']);assert.equal(a.category,4);assert.equal(compareScores(a.score,b.score),-1);
 assert.equal(evaluateFive(['K♥','A♣','2♦','3♠','4♥']).category,0);
 assert.equal(bestHand(['A♥','A♣','A♦','K♥','K♣','K♦','2♠']).name,'Full house');
 assert.equal(bestHand(['A♥','A♣','K♦','K♥','Q♣','Q♦','2♠']).category,2);
 assert.equal(compareScores(evaluateFive(['A♥','J♥','8♥','5♥','2♥']).score,evaluateFive(['A♣','J♣','8♣','4♣','3♣']).score),1);
 const board=['A♥','K♥','Q♥','J♥','10♥'];assert.equal(compareScores(bestHand([...board,'2♣','3♦']).score,bestHand([...board,'A♣','A♦']).score),0);
 assert.equal(compareScores(evaluateFive(['7♥','7♣','A♦','Q♠','4♥']).score,evaluateFive(['7♦','7♠','A♣','J♥','9♦']).score),1);
 assert.throws(()=>bestHand(['A♥','A♥','Q♣','J♦','2♠']));
});
test('generated category examples have five legal cards and never introduce royal flush early',()=>{for(let category=0;category<9;category++)for(let i=0;i<100;i++){const hand=makeCategory(category,randomSeed(category+':'+i));assert.equal(new Set(hand).size,5);assert.equal(evaluateFive(hand).category,category);if(category===8)assert.notEqual(evaluateFive(hand).name,'Royal flush');}});
test('visual comparison and sorting answers follow exact scores with no duplicated dealt cards',()=>{for(let i=0;i<100;i++){for(const style of['strongest','sort']){const q=visualChallenge(style,'x'+i,{maxCategory:8,royal:true}),scores=q.optionHands.map(h=>evaluateFive(h).score);if(style==='sort'){const order=q.correctOrder;for(let j=1;j<order.length;j++)assert.equal(compareScores(scores[order[j-1]],scores[order[j]]),-1);}else for(const score of scores)assert.ok(compareScores(scores[q.answer],score)>=0);}const q=visualChallenge('showdown','y'+i);assert.equal(new Set([...q.board,...q.players.flat()]).size,9);const d=compareScores(bestHand([...q.board,...q.players[0]]).score,bestHand([...q.board,...q.players[1]]).score);assert.equal(q.answer,d>0?0:d<0?1:2);}});
