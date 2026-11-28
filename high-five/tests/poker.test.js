const assert=require('node:assert/strict');
const P=require('../app/src/main/assets/poker.js');
const parse=s=>s.split(' ').map(t=>'23456789TJQKA'.indexOf(t[0])+13*'cdhs'.indexOf(t[1]));
const E=s=>P.evaluate(parse(s));
for(const [s,cat]of [
 ['Ac Kc Qc Jc Tc',8],['9h 8h 7h 6h 5h',8],['Ac Ah Ad As 2c',7],['Kc Kh Kd 2s 2c',6],['Ac Jc 9c 6c 2c',5],['Ac 2h 3d 4s 5c',4],['Kc Kh Kd 7s 2c',3],['Ac Ah 2d 2s 5c',2],['Ac Ah 3d 7s 5c',1],['Ac Kh 9d 7s 5c',0]
])assert.equal(E(s).score[0],cat,s);
assert.equal(P.compare(E('Ac 2h 3d 4s 5c').score,E('2c 3h 4d 5s 6c').score),-1);
assert.equal(P.compare(E('Ac Ah Kc Qd 2s').score,E('As Ad Kh Jd 9s').score),1);
assert.equal(P.compare(E('Ac Ah Kc Kd 2s').score,E('As Ad Qh Qd Ks').score),1);
assert.equal(P.compare(E('3c 3h 3d As Ac').score,E('2s 2d 2h Kd Ks').score),1);
assert.equal(P.compare(E('Ac Kd Qh Js 9c').score,E('Ah Ks Qc Jd 9s').score),0);
assert.equal(E('Qc Kh Ad 2s 3c').score[0],0,'aces do not wrap');
assert.throws(()=>P.evaluate([1,1,2,3,4]));
const board=parse('Ah Kh Qh Jh Th'),hole=parse('2c 3d');
assert.equal(P.best(hole,board,'holdem').category,'Royal flush','Holdem can play the board');
const omHole=parse('2c 3d 4s 7c 9d');
assert.equal(P.best(omHole,board,'omaha').score[0],0,'Omaha must use two private cards');
assert.equal(P.legal(omHole,board,board,'omaha'),false);
assert.equal(P.legal(omHole,board,[...omHole.slice(0,2),...board.slice(0,3)],'omaha'),true);
assert.equal(P.legal(hole,board,[1,1,1,1,1],'holdem'),false);
assert.equal(P.legal(hole,board,null,'holdem'),false);
let seed=7;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32;};
for(let i=0;i<800;i++)for(const mode of ['omaha','holdem']){
 const d=P.deal(mode,random),all=d.hole.flat().concat(d.board);assert.equal(new Set(all).size,all.length);
 for(const h of d.hole){const b=P.best(h,d.board,mode);assert(P.legal(h,d.board,b.cards,mode));assert.equal(P.compare(P.evaluate(b.cards.slice().reverse()).score,b.score),0);const exhaustive=P.combinations(h.concat(d.board),5).filter(s=>P.legal(h,d.board,s,mode));for(const s of exhaustive)assert(P.compare(P.evaluate(s).score,b.score)<=0);}
}
console.log('Poker checks passed: all categories, wheels, kickers, ties, 1,600 random deals, exhaustive legal-choice comparisons.');
