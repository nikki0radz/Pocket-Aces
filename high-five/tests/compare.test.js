const assert=require('node:assert/strict'),P=require('../app/src/main/assets/poker.js'),C=require('../app/src/main/assets/compare.js');
let seed=9187;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32;};
const winners=new Set(),categories=new Set(),focuses=new Set();
for(const game of ['faceoff','kickers','holdemQuiz','omahaQuiz']){
 const seen=new Set();let ties=0;
 for(let i=1;i<=600;i++){
  const d=C.generate(game,i,random),all=d.hole.flat().concat(d.board),s=C.solve(d,game);assert.equal(new Set(all).size,all.length,'single real deck: '+game);
  assert.equal(d.hole.length,2);assert.equal(d.board.length,['faceoff','kickers'].includes(game)?0:5);
  assert.equal(d.hole[0].length,game==='holdemQuiz'?2:5);
  assert(['a','b','tie'].includes(s.winner));winners.add(s.winner);if(s.winner==='tie')ties++;
  assert.equal(s.winner,P.compare(s.hands[0].score,s.hands[1].score)===0?'tie':P.compare(s.hands[0].score,s.hands[1].score)>0?'a':'b');
  for(let j=0;j<2;j++){
   categories.add(s.hands[j].score[0]);
   if(d.board.length)assert(P.legal(d.hole[j],d.board,s.hands[j].cards,d.mode));
   else assert.deepEqual([...s.hands[j].cards].sort((a,b)=>a-b),[...d.hole[j]].sort((a,b)=>a-b));
  }
  const reverse=C.solve({...d,hole:d.hole.slice().reverse()},game);assert.equal(reverse.winner,s.winner==='tie'?'tie':s.winner==='a'?'b':'a');
  focuses.add(C.focus(...s.hands));seen.add(JSON.stringify(d));
 }
 assert(seen.size>400,game+' sufficiently varied');assert(ties>0,game+' includes ties');
}
assert.equal(categories.size,9,'all hand categories occur');assert.deepEqual([...winners].sort(),['a','b','tie']);assert(focuses.has('The kicker decides'));assert(focuses.has('A genuine tie'));
for(let cat=0;cat<=8;cat++)for(let i=0;i<40;i++){const hand=C.makeHand(cat,Array.from({length:52},(_,i)=>i),random);assert(hand);assert.equal(P.evaluate(hand).score[0],cat);}
console.log('Comparison checks passed: 2,400 unique-deck questions; all categories and answer types; legal Omaha combinations; variable ranks, sides and suits; 360 constructed hands.');
