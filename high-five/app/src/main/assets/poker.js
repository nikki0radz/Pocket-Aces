(function(root){
 'use strict';
 const ranks='23456789TJQKA', suits=['♣','♦','♥','♠'];
 const categories=['High card','One pair','Two pair','Three of a kind','Straight','Flush','Full house','Four of a kind','Straight flush'];
 const word=n=>({14:'ace',13:'king',12:'queen',11:'jack',10:'ten',9:'nine',8:'eight',7:'seven',6:'six',5:'five',4:'four',3:'three',2:'two'})[n];
 const plural=n=>n===6?'sixes':word(n)+'s';
 function card(id){if(!Number.isInteger(id)||id<0||id>51)throw Error('Invalid card');return {id,rank:2+id%13,suit:Math.floor(id/13),label:ranks[id%13]==='T'?'10':ranks[id%13],symbol:suits[Math.floor(id/13)]};}
 function combinations(a,k){const out=[];function walk(start,p){if(p.length===k){out.push(p);return;}for(let i=start;i<=a.length-(k-p.length);i++)walk(i+1,p.concat(a[i]));}walk(0,[]);return out;}
 function compare(a,b){for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return Math.sign(d);}return 0;}
 function evaluate(ids){
  if(ids.length!==5||new Set(ids).size!==5)throw Error('Choose five different cards');
  const cs=ids.map(card), rs=cs.map(c=>c.rank).sort((a,b)=>b-a), counts={};rs.forEach(r=>counts[r]=(counts[r]||0)+1);
  const groups=Object.keys(counts).map(Number).sort((a,b)=>counts[b]-counts[a]||b-a);
  const flush=cs.every(c=>c.suit===cs[0].suit),unique=[...new Set(rs)];
  let straight=unique.length===5&&rs[0]-rs[4]===4?rs[0]:unique.join(',')==='14,5,4,3,2'?5:0, score;
  if(flush&&straight)score=[8,straight];
  else if(counts[groups[0]]===4)score=[7,...groups];
  else if(counts[groups[0]]===3&&counts[groups[1]]===2)score=[6,...groups];
  else if(flush)score=[5,...rs];
  else if(straight)score=[4,straight];
  else if(counts[groups[0]]===3)score=[3,...groups];
  else if(counts[groups[0]]===2&&counts[groups[1]]===2)score=[2,...groups];
  else if(counts[groups[0]]===2)score=[1,...groups];
  else score=[0,...rs];
  let detail=categories[score[0]];
  switch(score[0]){
   case 0:detail=word(score[1])+' high';break;
   case 1:detail='a pair of '+plural(score[1]);break;
   case 2:detail=plural(score[1])+' and '+plural(score[2]);break;
   case 3:detail='three '+plural(score[1]);break;
   case 4:detail='a '+word(score[1])+'-high straight';break;
   case 5:detail=(score[1]===14||score[1]===8?'an ':'a ')+word(score[1])+'-high flush';break;
   case 6:detail=plural(score[1])+' full of '+plural(score[2]);break;
   case 7:detail='four '+plural(score[1]);break;
   case 8:detail=score[1]===14?'a royal flush':'a '+word(score[1])+'-high straight flush';break;
  }
  return {cards:ids.slice(),score,category:score[0]===8&&score[1]===14?'Royal flush':categories[score[0]],detail};
 }
 function legal(hole,board,chosen,mode){return Array.isArray(chosen)&&chosen.length===5&&new Set(chosen).size===5&&chosen.every(c=>hole.includes(c)||board.includes(c))&&(mode==='holdem'||(chosen.filter(c=>hole.includes(c)).length===2&&chosen.filter(c=>board.includes(c)).length===3));}
 function best(hole,board,mode){const sets=mode==='holdem'?combinations(hole.concat(board),5):combinations(hole,2).flatMap(h=>combinations(board,3).map(b=>h.concat(b)));let winner=null;for(const s of sets){const v=evaluate(s);if(!winner||compare(v.score,winner.score)>0)winner=v;}return winner;}
 function shuffle(random){const a=Array.from({length:52},(_,i)=>i);const rng=random||(()=>{const u=new Uint32Array(1);root.crypto.getRandomValues(u);return u[0]/4294967296;});for(let i=51;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function deal(mode,random){const d=shuffle(random),n=mode==='holdem'?2:5;return {hole:[d.slice(0,n),d.slice(n,2*n)],board:d.slice(2*n,2*n+5)};}
 function reason(a,b){const c=compare(a.score,b.score);if(c===0)return 'Same hand strength, including every kicker. Suits never break a tie.';const hi=c>0?a:b,lo=c>0?b:a;if(hi.score[0]!==lo.score[0])return hi.category+' beats '+lo.category.toLowerCase()+'.';let p=1;while(hi.score[p]===lo.score[p])p++;
  if([0,4,5,8].includes(hi.score[0])){
   if(p===1)return (hi.score[0]===0?'Neither has a pair or better. ':'Both have a '+categories[hi.score[0]].toLowerCase()+'. ')+word(hi.score[p])[0].toUpperCase()+word(hi.score[p]).slice(1)+' high beats '+word(lo.score[p])+' high.';
   return 'The first '+(p-1)+' card rank'+(p>2?'s':'')+' match'+(p===2?'es':'')+'. The next card decides it: '+word(hi.score[p])+' beats '+word(lo.score[p])+'.'+(hi.score[0]===5?' All five flush cards count.':'');
  }
  const main={1:1,2:2,3:1,6:2,7:1}[hi.score[0]]||0;if(p<=main)return 'Both have '+hi.category.toLowerCase()+'. The '+plural(hi.score[p])+' beat the '+plural(lo.score[p])+'.';return 'The matching cards tie, so the next side card (the kicker) decides it: '+word(hi.score[p])+' beats '+word(lo.score[p])+'.';}
 const api={card,combinations,compare,evaluate,legal,best,shuffle,deal,reason,categories};
 if(typeof module!=='undefined')module.exports=api;root.Poker=api;
})(typeof globalThis!=='undefined'?globalThis:this);
