const assert=require('node:assert/strict'),P=require('../app/src/main/assets/poker.js'),T=require('../app/src/main/assets/table-practice.js');
const parse=s=>s.split(' ').map(t=>'23456789TJQKA'.indexOf(t[0])+13*'cdhs'.indexOf(t[1]));
let seed=345;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32;};
let n=0;const stages=new Set();
for(let players=2;players<=9;players++)for(const board of [0,3,4,5])for(let i=0;i<35;i++){
 const d=T.deal(players,board,random),all=d.hole.flat().concat(d.board),s=T.solve(d);assert.equal(d.hole.length,players);assert.equal(new Set(all).size,all.length);assert.equal(d.board.length,board||d.board.length);assert([3,4,5].includes(d.board.length));stages.add(d.board.length);
 assert(s.winners.length>0);assert(T.grade(s.winners,s.winners));assert(!T.grade(s.winners.concat(s.winners[0]),s.winners));
 for(let p=0;p<players;p++){
  assert(P.legal(d.hole[p],d.board,s.hands[p].cards,'holdem'));
  for(const combo of P.combinations(d.hole[p].concat(d.board),5))assert(P.compare(P.evaluate(combo).score,s.hands[p].score)<=0);
  assert.equal(s.winners.includes(p),P.compare(s.hands[p].score,s.hands[s.winners[0]].score)===0);
 }
 const rotated=T.solve({...d,hole:d.hole.slice(1).concat([d.hole[0]])});assert.deepEqual(rotated.winners,s.winners.map(i=>(i+players-1)%players).sort((a,b)=>a-b));n++;
}
assert.deepEqual([...stages].sort(),[3,4,5]);
const flop=T.solve({board:parse('Ah 7h 2h'),hole:[parse('Kh 3c'),parse('7c 7d'),parse('Ac Qc')]});assert.deepEqual(flop.winners,[1],'a four-heart draw is not a flush');
const turn=T.solve({board:parse('Ac Ad 7c 6d'),hole:[parse('Kc Qc'),parse('Kh Jc'),parse('2c 3d')]});assert.deepEqual(turn.winners,[0],'turn can be decided by a kicker');
const boardTie=T.solve({board:parse('Ah Kh Qh Jh Th'),hole:[parse('2c 3d'),parse('4c 5d'),parse('6c 7d'),parse('8c 9d')]});assert.deepEqual(boardTie.winners,[0,1,2,3]);assert(boardTie.reason.includes('shared board'));
const subset=T.solve({board:parse('Ac Kd Qh 7s 2c'),hole:[parse('Jh Th'),parse('Js Ts'),parse('9c 9d')]});assert.deepEqual(subset.winners,[0,1]);assert(!T.grade([0],subset.winners));assert(!T.grade([0,1,2],subset.winners));assert(T.grade([1,0],subset.winners));
assert.throws(()=>T.deal(10,5));assert.throws(()=>T.deal(2,2));assert.throws(()=>T.solve({board:parse('Ac Kd Qh'),hole:[parse('Ac 2c'),parse('3c 4c')]}));
console.log('Table Reader passed:',n,'tables across 2–9 players, all board stages, every legal five-card comparison, seat-order symmetry, made hands vs draws, kickers, full/subset ties and exact multi-winner grading.');
