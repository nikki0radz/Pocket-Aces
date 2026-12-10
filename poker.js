// Exact standard high-hand evaluation. No AI is used to decide correct answers.
export const ranks=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
export const suits=['♥','♦','♣','♠'];
export const deck=suits.flatMap(s=>ranks.map(r=>r+s));
export const categoryNames=['High card','One pair','Two pair','Three of a kind','Straight','Flush','Full house','Four of a kind','Straight flush'];
const value=c=>ranks.indexOf(c.slice(0,-1))+2;
export function compareScores(a,b){for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return Math.sign(d);}return 0;}
export function evaluateFive(cards){
 if(cards.length!==5||new Set(cards).size!==5||cards.some(c=>!deck.includes(c)))throw new Error('Five valid unique cards required');
 const numbers=cards.map(value).sort((a,b)=>b-a),counts=new Map();for(const n of numbers)counts.set(n,(counts.get(n)||0)+1);
 const groups=[...counts].sort((a,b)=>b[1]-a[1]||b[0]-a[0]),flush=cards.every(c=>c.at(-1)===cards[0].at(-1));
 const unique=[...new Set(numbers)];let straight=0;if(unique.length===5){if(unique[0]-unique[4]===4)straight=unique[0];else if(unique.join(',')==='14,5,4,3,2')straight=5;}
 let score;
 if(flush&&straight)score=[8,straight];else if(groups[0][1]===4)score=[7,groups[0][0],groups[1][0]];
 else if(groups[0][1]===3&&groups[1][1]===2)score=[6,groups[0][0],groups[1][0]];
 else if(flush)score=[5,...numbers];else if(straight)score=[4,straight];else if(groups[0][1]===3)score=[3,groups[0][0],...groups.slice(1).map(x=>x[0])];
 else if(groups[0][1]===2&&groups[1][1]===2)score=[2,Math.max(groups[0][0],groups[1][0]),Math.min(groups[0][0],groups[1][0]),groups[2][0]];
 else if(groups[0][1]===2)score=[1,groups[0][0],...groups.slice(1).map(x=>x[0])];else score=[0,...numbers];
 return {score,category:score[0],name:score[0]===8&&score[1]===14?'Royal flush':categoryNames[score[0]],cards:[...cards]};
}
export function bestHand(cards){
 if(cards.length<5||cards.length>7||new Set(cards).size!==cards.length||cards.some(c=>!deck.includes(c)))throw new Error('Five to seven valid unique cards required');
 let best=null;for(let a=0;a<cards.length-4;a++)for(let b=a+1;b<cards.length-3;b++)for(let c=b+1;c<cards.length-2;c++)for(let d=c+1;d<cards.length-1;d++)for(let e=d+1;e<cards.length;e++){const hand=evaluateFive([cards[a],cards[b],cards[c],cards[d],cards[e]]);if(!best||compareScores(hand.score,best.score)>0)best=hand;}return best;
}
export function randomSeed(seed){let n=2166136261;for(const c of String(seed))n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
export function shuffled(items,rng){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function makeCategory(category,rng,royal=false){
 const pick=a=>a[Math.floor(rng()*a.length)],symbol=pick(suits);let nums;
 for(let attempt=0;attempt<200;attempt++){
  const all=shuffled(ranks,rng);
  if(category===8||category===4){const top=royal?14:5+Math.floor(rng()*(category===8?9:10));nums=top===5?['A','2','3','4','5']:Array.from({length:5},(_,i)=>ranks[top-6+i]);}
  else if(category===7)nums=[all[0],all[0],all[0],all[0],all[1]];
  else if(category===6)nums=[all[0],all[0],all[0],all[1],all[1]];
  else if(category===3)nums=[all[0],all[0],all[0],all[1],all[2]];
  else if(category===2)nums=[all[0],all[0],all[1],all[1],all[2]];
  else if(category===1)nums=[all[0],all[0],all[1],all[2],all[3]];
  else nums=all.slice(0,5);
  const used=new Map();const cards=nums.map((n,i)=>{const taken=used.get(n)||[];let s=(category===5||category===8)?symbol:pick(suits.filter(s=>!taken.includes(s)));taken.push(s);used.set(n,taken);return n+s;});
  if(evaluateFive(cards).category===category&&(!royal||evaluateFive(cards).name==='Royal flush'))return shuffled(cards,rng);
 }
 throw new Error('Could not construct hand category');
}
export function highestLearned(completed){const levels=[['high-card',0],['hand-pair',1],['hand-two-pair',2],['hand-trips',3],['hand-straight',4],['hand-flush',5],['hand-full-house',6],['hand-quads',7],['hand-straight-flush',8]];let max=-1;for(const [id,n]of levels){if(!completed.includes(id))break;max=n;}return max;}
function handSummary(hand){const s=hand.score,r=n=>ranks[n-2],list=s.slice(1).map(r).join(', ');switch(s[0]){case 1:return 'One pair: '+r(s[1])+'s; other cards '+s.slice(2).map(r).join(', ');case 2:return 'Two pair: '+r(s[1])+'s and '+r(s[2])+'s; other card '+r(s[3]);case 3:return 'Three '+r(s[1])+'s; other cards '+s.slice(2).map(r).join(', ');case 6:return 'Full house: three '+r(s[1])+'s and two '+r(s[2])+'s';case 7:return 'Four '+r(s[1])+'s; other card '+r(s[2]);default:return hand.name+': '+list;}}
function comparisonReason(hands,winner){const a=hands[winner],b=hands[1-winner];if(a.category!==b.category)return a.name+' ranks above '+b.name.toLowerCase()+'.';const index=a.score.findIndex((n,i)=>i>0&&n!==b.score[i]);return 'Both have '+categoryNames[a.category].toLowerCase()+'. At the first different rank, '+ranks[a.score[index]-2]+' beats '+ranks[b.score[index]-2]+'.';}
export function visualChallenge(style,seed,{maxCategory=8,royal=false}={}){
 const rng=randomSeed(seed),pick=a=>a[Math.floor(rng()*a.length)];
 if(style==='showdown'){
  for(let i=0;i<500;i++){const cards=shuffled(deck,rng).slice(0,9),board=cards.slice(0,5),players=[cards.slice(5,7),cards.slice(7,9)],hands=players.map(p=>bestHand([...p,...board]));if(hands.some(h=>h.category>maxCategory))continue;
   const result=compareScores(hands[0].score,hands[1].score),answer=result===0?2:result>0?0:1;
   return {style,prompt:'Who has the better best-five-card result?',options:['Owen','Maya','It is a tie'],answer,board,players,hands,explanation:result===0?'Both have the same best five-card value. Unused cards cannot break the tie.':`${answer===0?'Owen':'Maya'} wins.\n\nOwen: ${handSummary(hands[0])}.\nMaya: ${handSummary(hands[1])}.\n\n${comparisonReason(hands,answer)}`,winnerCards:result===0?[]:hands[answer].cards};
  }throw new Error('Could not build a showdown');
 }
 const categories=shuffled(Array.from({length:maxCategory+1},(_,i)=>i),rng).slice(0,Math.min(4,maxCategory+1));
 if(style==='recognise'){
  const category=pick(categories),cards=makeCategory(category,rng,royal&&category===8&&rng()>.5),hand=evaluateFive(cards);
  const names=categories.map(c=>categoryNames[c]);if(hand.name==='Royal flush'&&!names.includes('Royal flush'))names.push('Royal flush');
  const options=shuffled(names,rng);return {style,prompt:'Which pattern do these five cards make?',cards,options,answer:options.indexOf(hand.name),explanation:`These five cards make ${hand.name.toLowerCase()}.`,category};
 }
 const optionHands=categories.map(c=>makeCategory(c,rng,royal&&c===8&&rng()>.5)),evaluated=optionHands.map(evaluateFive);
 if(style==='sort'){
  const correctOrder=optionHands.map((_,i)=>i).sort((a,b)=>compareScores(evaluated[a].score,evaluated[b].score));
  return {style,kind:'sort',prompt:'Arrange these hands from weakest to strongest.',options:optionHands.map((_,i)=>'Hand '+String.fromCharCode(65+i)),optionHands,correctOrder,answer:0,explanation:'From weakest to strongest: '+correctOrder.map(i=>evaluated[i].name).join(', ')+'.'};
 }
 const answer=evaluated.reduce((best,h,i)=>compareScores(h.score,evaluated[best].score)>0?i:best,0);
 return {style:'strongest',prompt:'Tap the strongest five-card hand.',optionHands,options:optionHands.map((_,i)=>'Hand '+String.fromCharCode(65+i)),answer,explanation:`Hand ${String.fromCharCode(65+answer)} is strongest: ${evaluated[answer].name}. Compare the category before individual card values.`};
}
export function lessonVisualQuestion(lesson,conceptIndex,attempt){
 const categories={'high-card':0,'hand-pair':1,'hand-two-pair':2,'hand-trips':3,'hand-straight':4,'hand-flush':5,'hand-full-house':6,'hand-quads':7,'hand-straight-flush':8,'hand-royal':8,'rank-ladder':8};
 if(!(lesson.id in categories))return null;const max=categories[lesson.id],rng=randomSeed(lesson.id+':'+conceptIndex+':'+attempt);
 if(lesson.id==='rank-ladder')return visualChallenge(conceptIndex?'sort':'strongest',lesson.id+attempt+conceptIndex,{maxCategory:8,royal:true});
 if(conceptIndex===0){const cards=makeCategory(max,rng,lesson.id==='hand-royal'),name=evaluateFive(cards).name,lower=Array.from({length:max},(_,i)=>categoryNames[i]);const options=shuffled([name,...shuffled(lower,rng).slice(0,2)],rng);if(options.length===1)return null;return {prompt:'Name the pattern in these five cards.',cards,options,answer:options.indexOf(name),explanation:`These cards make ${name.toLowerCase()}.`};}
 // Recognition of each new type precedes comparisons against already passed types.
 if(max>0)return visualChallenge('strongest',lesson.id+':compare:'+attempt,{maxCategory:max,royal:lesson.id==='hand-royal'});
 return null;
}
