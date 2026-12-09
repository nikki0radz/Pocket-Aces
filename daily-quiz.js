import {lessons} from './data.js';
const extras=[
 {id:'per-suit',variants:[{prompt:'How many cards belong to each suit?',options:['4','13','52'],answer:1,explanation:'The 52-card deck has four suits, with 13 cards in each.',cards:[]},{prompt:'Each of the four card families contains how many cards?',options:['13','26','10'],answer:0,explanation:'There are 13 cards in every suit.',cards:[]}]},
 {id:'jokers',variants:[{prompt:'Do we keep jokers in our standard poker deck?',options:['Yes','No'],answer:1,explanation:'The poker deck in this course has 52 cards and no jokers.',cards:[]},{prompt:'Before using a pack for the poker we are learning, what do we take out?',options:['All the hearts','The jokers','The kings'],answer:1,explanation:'Take out the jokers; the remaining standard deck contains 52 cards.',cards:[]}]},
 {id:'pack-name',variants:[{prompt:'What is the whole pack of cards called?',options:['A deck','A pot','A seat'],answer:0,explanation:'A deck means the pack of cards.',cards:[]},{prompt:'Someone says “shuffle the deck”. What do they mean by deck?',options:['The chip pile','The pack of cards','A player’s chair'],answer:1,explanation:'A deck is a pack of cards.',cards:[]}]}
];
export function dailyBank(state){return lessons.filter(l=>(state.seen[l.id]||0)>=l.pages.length||state.completed.includes(l.id)).flatMap(l=>[...l.concepts,...(l.id==='deck'?extras:[])].flatMap(c=>c.variants.map((q,index)=>({...q,id:l.id+':'+c.id+':'+index,lessonId:l.id,conceptId:c.id,variantIndex:index,topic:l.title}))));}
function hash(s){let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;}
function shuffle(items,seed){const result=[...items];let n=hash(seed);for(let i=result.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const j=n%(i+1);[result[i],result[j]]=[result[j],result[i]];}return result;}
export function createDailyRun(state,day,length=5){
 const bank=dailyBank(state);if(bank.length<5)return null;
 const count=length===10?10:5,ordered=shuffle(bank,day+':questions'),chosen=[],topics=new Set();
 // Prefer different concepts, then use fresh variants when the early topic pool is small.
 for(const q of ordered){const topic=q.lessonId+':'+q.conceptId;if(!topics.has(topic)){chosen.push(q.id);topics.add(topic);}if(chosen.length===count)break;}
 for(const q of ordered){if(chosen.length===count)break;if(!chosen.includes(q.id))chosen.push(q.id);}
 return {day,questionIds:chosen,passed:[],attempts:{}};
}
export function cleanDailyRuns(state,saved){
 const bank=new Set(dailyBank(state).map(q=>q.id)),out={};
 if(!saved||typeof saved!=='object')return out;
 for(const day of Object.keys(saved).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)).sort().slice(-14)){
  const raw=saved[day];if(!Array.isArray(raw?.questionIds))continue;
  const ids=[...new Set(raw.questionIds.filter(id=>bank.has(id)))].slice(0,10);if(ids.length<5)continue;
  const passed=Array.isArray(raw.passed)?ids.filter(id=>raw.passed.includes(id)):[];
  const attempts=Object.fromEntries(ids.map(id=>[id,Math.max(0,Math.min(100,Number(raw.attempts?.[id])||0))]));
  out[day]={day,questionIds:ids,passed,attempts};
 }
 return out;
}
export function ensureDailyRun(state,day,length=5){state.dailyRuns??={};return state.dailyRuns[day]??(state.dailyRuns[day]=createDailyRun(state,day,length));}
export const dailyDone=(state,day)=>!!state.dailyRuns?.[day]&&state.dailyRuns[day].passed.length===state.dailyRuns[day].questionIds.length;
export function dailyRunQuestion(state,run){
 if(!run)return null;const id=run.questionIds.find(id=>!run.passed.includes(id));if(!id)return null;
 const bank=dailyBank(state),original=bank.find(q=>q.id===id);if(!original)return null;
 const attempt=run.attempts[id]||0,variants=bank.filter(q=>q.lessonId===original.lessonId&&q.conceptId===original.conceptId);
 const variant=variants[(original.variantIndex+attempt)%variants.length],correct=variant.options[variant.answer];
 const options=shuffle(variant.options,run.day+id+':options');
 // Rotate the options on retries as well as changing the wording.
 for(let i=0;i<attempt%options.length;i++)options.push(options.shift());
 return {...variant,options,answer:options.indexOf(correct),runQuestionId:id};
}
export function recordDaily(state,run,question,selected){
 if(!run||!run.questionIds.includes(question.runQuestionId)||!Number.isInteger(selected)||selected<0||selected>=question.options.length)return false;
 const correct=selected===question.answer,id=question.runQuestionId;
 if(correct){if(!run.passed.includes(id))run.passed.push(id);}else run.attempts[id]=(run.attempts[id]||0)+1;
 if(run.passed.length===run.questionIds.length){state.lastQuizDay=run.day;state.daily[run.day+':quiz']=true;}
 return correct;
}
