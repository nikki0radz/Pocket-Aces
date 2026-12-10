import {lessons} from './data.js';
import {highestLearned,visualChallenge,randomSeed,shuffled,deck,ranks} from './poker.js';
const dateKey=date=>{const p=n=>String(n).padStart(2,'0');return date.getFullYear()+'-'+p(date.getMonth()+1)+'-'+p(date.getDate());};
const today=()=>dateKey(new Date());
export function dailyBank(state){return lessons.filter(l=>state.completed.includes(l.id)).flatMap(l=>l.concepts.flatMap(c=>c.variants.map((q,i)=>({...q,id:l.id+':'+c.id+':'+i,lessonId:l.id,conceptId:c.id,variantIndex:i,topic:l.title}))));}
function stylesFor(state){
 const max=highestLearned(state.completed),styles=['card'];
 if(max>=1)styles.push('recognise','strongest');
 if(state.completed.includes('rank-ladder'))styles.push('sort');
 if(state.completed.includes('tie-five')&&state.completed.includes('best-five-seven')&&state.completed.includes('river-only'))styles.push('showdown');
 return styles;
}
function cardQuestion(state,seed){
 const rng=randomSeed(seed),card=deck[Math.floor(rng()*deck.length)],suit=card.at(-1),rank=card.slice(0,-1),suits=['Hearts','Diamonds','Clubs','Spades'],symbol=['♥','♦','♣','♠'];
 if(state.completed.includes('ranks')){const other=shuffled(deck.filter(c=>c.slice(0,-1)!==rank),rng)[0],answer=ranks.indexOf(rank)>ranks.indexOf(other.slice(0,-1))?0:1;return {cards:[card,other],options:['Left card','Right card'],answer,prompt:'Which single card has the higher rank?',explanation:`${answer?'The right':'The left'} card has the higher rank. Suit does not change a single card’s rank.`};}
 return {cards:[card],options:suits,answer:symbol.indexOf(suit),prompt:'Which family does this card belong to?',explanation:`The ${suit} symbol means ${suits[symbol.indexOf(suit)].toLowerCase()}.`};
}
export function createDailyRun(state,day,length=5,serial=0){
 const bank=dailyBank(state);if(!bank.length)return null;
 const count=length===10?10:5,styles=stylesFor(state),maxCategory=highestLearned(state.completed),advanced=styles.includes('showdown'),rng=randomSeed(day+':'+serial),slots=[];
 const recent=bank.filter(q=>lessons.findIndex(l=>l.id===q.lessonId)>=Math.max(0,state.completed.length-5));
 for(let i=0;i<count;i++){
  // Once hands are known, mostly play with whole hands; keep a little recent recall.
  let style;if(styles.length===1)style=i%3===2?'recall':'card';else if(advanced)style=['showdown','strongest','sort','showdown','recall'][i%5];else style=i%5===4?'recall':styles.filter(s=>s!=='card')[i%(styles.length-1)];
  const available=recent.length?recent:bank,source=available[Math.floor(rng()*available.length)];
  slots.push({id:'q'+i,style,sourceId:source.id,maxCategory,royal:state.completed.includes('hand-royal')});
 }
 return {schema:3,day,preparedFor:day,startedOn:'',completedOn:'',questionIds:slots.map(s=>s.id),slots,passed:[],attempts:{},serial};
}
export function cleanDailyRuns(state,saved){
 const out={},styles=new Set(stylesFor(state)),bank=new Set(dailyBank(state).map(q=>q.id));
 if(!saved||typeof saved!=='object')return out;
 for(const [key,raw]of Object.entries(saved).slice(-25)){
  if(raw?.schema!==3||!/^\d{4}-\d{2}-\d{2}$/.test(raw.day)||!Array.isArray(raw.slots)||![5,10].includes(raw.slots.length))continue;
  const slots=raw.slots.filter(s=>typeof s.id==='string'&&(styles.has(s.style)||s.style==='recall')&&(s.style!=='recall'||bank.has(s.sourceId))&&Number.isInteger(s.maxCategory)&&s.maxCategory<=highestLearned(state.completed));
  if(slots.length!==raw.slots.length||new Set(slots.map(s=>s.id)).size!==slots.length)continue;
  for(const slot of slots)slot.royal=slot.royal===true&&state.completed.includes('hand-royal');
  const ids=slots.map(s=>s.id),passed=ids.filter(id=>raw.passed?.includes(id));
  out[key]={...raw,slots,questionIds:ids,passed,attempts:Object.fromEntries(ids.map(id=>[id,Math.max(0,Math.min(10000,Number(raw.attempts?.[id])||0))])),startedOn:/^\d{4}-\d{2}-\d{2}$/.test(raw.startedOn)?raw.startedOn:'',completedOn:passed.length===ids.length&&/^\d{4}-\d{2}-\d{2}$/.test(raw.completedOn)?raw.completedOn:''};
 }
 return out;
}
export function prepareDailyQueue(state,day=today(),length=5){
 state.dailyRuns??={};if(!dailyBank(state).length)return [];
 const runs=Object.values(state.dailyRuns),active=runs.find(r=>r.startedOn&&!r.completedOn),finished=runs.filter(r=>r.completedOn).slice(-10),unstarted=runs.filter(r=>!r.startedOn&&!r.completedOn);
 // Refresh unused prepared challenges when the learner masters a new lesson.
 const fingerprint=state.completed.join('|');let queue=unstarted.filter(r=>r.fingerprint===fingerprint&&r.questionIds.length===(length===10?10:5)).slice(0,5),serial=Math.max(0,...runs.map(r=>r.serial||0))+1;
 while(queue.length<5){const r=createDailyRun(state,day,length,serial++);r.fingerprint=fingerprint;queue.push(r);}
 state.dailyRuns=Object.fromEntries([...finished,...(active?[active]:[]),...queue].map(r=>[r.day+':'+r.serial,r]));return queue;
}
export const dailyDone=(state,day)=>Object.values(state.dailyRuns||{}).some(r=>r.completedOn===day);
export function peekDailyRun(state,day=today()){const runs=Object.values(state.dailyRuns||{});return runs.find(r=>r.startedOn&&!r.completedOn)||runs.find(r=>r.completedOn===day)||null;}
export function ensureDailyRun(state,day,length=5,extra=false){
 prepareDailyQueue(state,day,length);const runs=Object.values(state.dailyRuns||{}),active=runs.find(r=>r.startedOn&&!r.completedOn);if(active)return active;
 if(!extra){const done=runs.find(r=>r.completedOn===day);if(done)return done;}
 const run=runs.find(r=>!r.startedOn&&!r.completedOn);if(!run)return null;run.startedOn=day;prepareDailyQueue(state,day,length);return run;
}
export function dailyRunQuestion(state,run){
 if(!run)return null;const id=run.questionIds.find(id=>!run.passed.includes(id));if(!id)return null;
 const slot=run.slots.find(s=>s.id===id),attempt=run.attempts[id]||0,seed=run.day+':'+run.serial+':'+id+':'+attempt;let q;
 if(slot.style==='recall'){
  const bank=dailyBank(state),original=bank.find(q=>q.id===slot.sourceId);if(!original)return null;
  const variants=bank.filter(q=>q.lessonId===original.lessonId&&q.conceptId===original.conceptId),v=variants[(original.variantIndex+attempt)%variants.length],order=shuffled(v.options.map((_,i)=>i),randomSeed(seed));q={...v,options:order.map(i=>v.options[i]),answer:order.indexOf(v.answer)};
 }else if(slot.style==='card')q={...cardQuestion(state,seed),topic:'Card practice'};
 else q={...visualChallenge(slot.style,seed,{maxCategory:slot.maxCategory,royal:slot.royal}),topic:slot.style==='showdown'?'Who wins?':slot.style==='sort'?'Put hands in order':'Hand patterns'};
 return {...q,runQuestionId:id,style:slot.style};
}
export function recordDaily(state,run,question,selected,completedDay=today()){
 if(!run||!run.questionIds.includes(question.runQuestionId)||run.completedOn)return false;
 const correct=question.kind==='sort'?Array.isArray(selected)&&selected.join(',')===question.correctOrder.join(','):Number.isInteger(selected)&&selected>=0&&selected<question.options.length&&selected===question.answer,id=question.runQuestionId;
 if(correct){if(!run.passed.includes(id))run.passed.push(id);}else run.attempts[id]=(run.attempts[id]||0)+1;
 if(run.passed.length===run.questionIds.length){run.completedOn=completedDay;state.lastQuizDay=completedDay;state.daily[completedDay+':quiz']=true;}
 return correct;
}
