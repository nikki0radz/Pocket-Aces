(function(root){
 'use strict';
 const P=root.Poker||(typeof require==='function'?require('./poker.js'):null);
 const games={
  faceoff:{name:'Five-card Faceoff',short:'Two hands. Which one wins?',detail:'Compare two complete five-card hands. Start here.',symbol:'♠'},
  kickers:{name:'Kicker Detective',short:'Same hand type. Spot the difference.',detail:'Practise pairs, kickers, straights, flushes and genuine ties.',symbol:'♦'},
  holdemQuiz:{name:'Hold’em Showdown',short:'Read the middle. Pick the winner.',detail:'Two cards each + a shared board. Who has the best five?',symbol:'♣'},
  omahaQuiz:{name:'Omaha Showdown',short:'Two from the hand. Three from the board.',detail:'Five cards each. Compare the best legal hands.',symbol:'♥'},
  build:{name:'Find your Five',short:'The original hand-building game.',detail:'Choose your own strongest five cards, then compare.',symbol:'✦'}
 };
 const rng=()=>{const x=new Uint32Array(1);root.crypto.getRandomValues(x);return x[0]/4294967296;};
 const pick=(a,r)=>a[Math.floor(r()*a.length)];
 function mix(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 const parse=s=>s.split(' ').map(t=>'23456789TJQKA'.indexOf(t[0])+13*'cdhs'.indexOf(t[1]));
 // These use a single real deck; same-rank full houses/quads cannot be tied in two independent hands.
 const tricky=[
  ['Ac Ah Kc Qd 2s','As Ad Kh Jd 9s'],
  ['Kc Kh 7c 7h Ad','Ks Kd 7d 7s Qc'],
  ['Ac Jc 9c 6c 2c','Ah Jh 9h 5h 3h'],
  ['Ac Kd 9c 6c 2h','Ah Ks 9d 5h 3h'],
  ['Ac Kc 9d 7h 3c','As Kh 9c 7d 3h'],
  ['7c 7d Ah Qc 9s','7h 7s Ac Qh 9c'],
  ['Ac 2d 3h 4s 5c','6c 2h 3s 4d 5h'],
  ['8c 8d 3h 3s Kc','7c 7d 6h 6s Ac'],
  ['5c 5d 5h Ac Ad','4c 4d 4h Ks Kh'],
  ['9c 9d 9h Qc 2s','8c 8d 8h Ac Ks'],
  ['Kc Qc 9c 6c 3c','Kh Qh 9h 6h 2h'],
  ['Tc Jd Qh Ks Ac','Th Js Qc Kd Ah']
 ];
 const holdemCases=[
  ['Ac Ad 7c 6d 2s','Kc Qc','Kh Jc'],
  ['Ac Ad Kc Kd Qh','2c 3d','4c 5d'],
  ['Ah Kh Qh Jh Th','2c 3d','4c 5d'],
  ['2c 3d 4h 5s 9c','Ac Qd','6c Kd'],
  ['7c 7d 7h As 2c','Kh Qh','Ks Jh'],
  ['Qh Jh 9h 3c 2d','Ah 4s','Kh 8h'],
  ['9c 9d 5c 2h Kd','5d Qc','Kh Jc'],
  ['2c 2d 2h 2s 9c','Ac 3d','Kh 4d']
 ];
 const omahaCases=[
  ['Ah Kh Qh Jh Th','2c 3d 4s 7c 9d','9h 8h 2s 3s 4d'],
  ['Ac Ad Ah Ks Kd','2c 3c 4h 5d 6s','Kh Qh 7c 8d 9s'],
  ['Ac Kd Qh 7s 2c','Jh Th 3c 4d 5s','Js Ts 3d 4c 5h'],
  ['2h 5h 9h Kc Kd','Ah 3c 4s 6d 7c','Qh Jh 2c 3d 4c'],
  ['3c 4d 5h Qs Kc','Ac 2d 8c 9s Jc','2c 6d 8h 9h Js']
 ];
 function transform(d,r){const suits=mix([0,1,2,3],r),conv=c=>c%13+suits[Math.floor(c/13)]*13;let hole=d.hole.map(h=>mix(h.map(conv),r));if(r()<.5)hole.reverse();return {hole,board:mix(d.board.map(conv),r)};}
 function fromTemplate(t,r,board){let d=board?{board:parse(t[0]),hole:[parse(t[1]),parse(t[2])]}:{board:[],hole:t.map(parse)};
  if(!board){const scores=d.hole.map(P.evaluate),ranks=[...new Set(d.hole.flat().map(c=>c%13))].sort((a,b)=>a-b);
   if(scores.every(s=>![4,8].includes(s.score[0]))){for(let i=0;i<20;i++){const mapped=mix(Array.from({length:13},(_,i)=>i),r).slice(0,ranks.length).sort((a,b)=>a-b),remap=c=>mapped[ranks.indexOf(c%13)]+13*Math.floor(c/13),hole=d.hole.map(h=>h.map(remap)),after=hole.map(P.evaluate);if(after.every((s,j)=>s.score[0]===scores[j].score[0])&&P.compare(after[0].score,after[1].score)===P.compare(scores[0].score,scores[1].score)){d={board:[],hole};break;}}}
  }return transform(d,r);
 }
 function makeHand(category,available,r){
  const getRank=c=>P.card(c).rank;
  for(let attempt=0;attempt<160;attempt++){
   let cards=[],used=new Set(),failed=false;
   const take=(count)=>{const ranks=mix(Array.from({length:13},(_,i)=>i+2),r).filter(rank=>!used.has(rank)&&available.filter(c=>getRank(c)===rank).length>=count);if(!ranks.length){failed=true;return;}const rank=ranks[0];used.add(rank);cards.push(...mix(available.filter(c=>getRank(c)===rank),r).slice(0,count));};
   if(category===0){for(let i=0;i<5;i++)take(1);}
   if(category===1){take(2);take(1);take(1);take(1);}
   if(category===2){take(2);take(2);take(1);}
   if(category===3){take(3);take(1);take(1);}
   if(category===6){take(3);take(2);}
   if(category===7){take(4);take(1);}
   if(category===5){const suit=pick([0,1,2,3],r);cards=mix(available.filter(c=>Math.floor(c/13)===suit),r).slice(0,5);}
   if(category===4||category===8){const high=5+Math.floor(r()*10),ranks=high===5?[14,2,3,4,5]:Array.from({length:5},(_,i)=>high-i),suit=pick([0,1,2,3],r);for(const rank of ranks){const options=available.filter(c=>getRank(c)===rank&&(category!==8||Math.floor(c/13)===suit));if(!options.length){failed=true;break;}cards.push(pick(options,r));}}
   if(!failed&&cards.length===5&&P.evaluate(cards).score[0]===category)return mix(cards,r);
  }
  return null;
 }
 function generate(game,round=1,random=rng){
  if(!games[game]||game==='build')throw Error('Unknown comparison game');
  let d,mode='holdem';
  if(game==='kickers')d=fromTemplate(pick(tricky,random),random,false);
  else if(game==='holdemQuiz'||game==='omahaQuiz'){
   mode=game==='omahaQuiz'?'omaha':'holdem';const cases=mode==='omaha'?omahaCases:holdemCases;
   d=round%2===0?fromTemplate(pick(cases,random),random,true):P.deal(mode,random);
  }else{
   const deck=Array.from({length:52},(_,i)=>i),cats=[0,1,1,2,2,3,4,5,6,7,8];
   const a=makeHand(pick(cats,random),deck,random),b=a&&makeHand(pick(cats,random),deck.filter(c=>!a.includes(c)),random);
   d=a&&b?{hole:[a,b],board:[]}:fromTemplate(pick(tricky,random),random,false);
   if(random()<.16)d=fromTemplate(tricky[4+Math.floor(random()*2)],random,false);
  }
  return {...d,mode};
 }
 function solve(d,game){const hands=d.hole.map(h=>d.board.length?P.best(h,d.board,d.mode):P.evaluate(h));const cmp=P.compare(hands[0].score,hands[1].score);return {hands,winner:cmp===0?'tie':cmp>0?'a':'b',reason:P.reason(hands[0],hands[1])};}
 function focus(a,b){if(P.compare(a.score,b.score)===0)return a.cards.every(c=>b.cards.includes(c))?'The board plays':'A genuine tie';if(a.score[0]!==b.score[0])return 'Hand rankings';const high=P.compare(a.score,b.score)>0?a:b;const low=high===a?b:a;let p=1;while(high.score[p]===low.score[p])p++;const main={1:1,2:2,3:1,6:2,7:1}[high.score[0]]||0;return [0,4,5,8].includes(high.score[0])?(p===1?'The highest card':'Look at the next card'):p>main?'The kicker decides':'Compare the matching ranks';}
 const api={games,generate,solve,focus,makeHand};if(typeof module!=='undefined')module.exports=api;root.Compare=api;
})(typeof globalThis!=='undefined'?globalThis:this);
