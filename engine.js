import {lessons} from './data.js';
import {awardCard,restoreRewards} from './collection.js';
import {stages,stageForLesson,stageUnlocked,stageReady} from './stages.js';
export const storageKey='pocket-aces-v1';
export const emptyState=()=>({version:1,completed:[],rewards:{},stagePassed:[],checkpointMastery:{},seen:{},mastery:{},attempts:{},daily:{},days:[],lastLessonDay:'',lastQuizDay:'',quietMotion:false,rewardPolicy:2});
export function normalizeState(raw){
 const s=emptyState();if(!raw||raw.version!==1)return s;
 const list=Array.isArray(raw.completed)?raw.completed:[];
 for(const l of lessons){if(list.includes(l.id))s.completed.push(l.id);else break;}
 for(const l of lessons){s.seen[l.id]=s.completed.includes(l.id)?l.pages.length:Math.max(0,Math.min(l.pages.length,Number(raw.seen?.[l.id])||0));s.mastery[l.id]=Array.isArray(raw.mastery?.[l.id])?l.concepts.filter(c=>raw.mastery[l.id].includes(c.id)).map(c=>c.id):[];}
 for(const stage of stages){s.checkpointMastery[stage.id]=stage.checks.filter(c=>raw.checkpointMastery?.[stage.id]?.includes(c.id)).map(c=>c.id);if(stageUnlocked(s,stage)&&stageReady(s,stage)&&raw.stagePassed?.includes(stage.id)&&s.checkpointMastery[stage.id].length===stage.checks.length)s.stagePassed.push(stage.id);}
 const keys=[...s.completed,...s.stagePassed.map(id=>'stage:'+id)];
 s.rewards=restoreRewards(keys,raw.rewards,raw.rewardPolicy===2);
 for(const stage of stages)if(!s.stagePassed.includes(stage.id)&&s.checkpointMastery[stage.id].length===stage.checks.length)s.checkpointMastery[stage.id].pop();
 s.attempts=raw.attempts&&typeof raw.attempts==='object'?raw.attempts:{};s.daily=raw.daily&&typeof raw.daily==='object'?raw.daily:{};
 s.days=Array.isArray(raw.days)?[...new Set(raw.days.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)))].slice(-365):[];
 for(const key of ['lastLessonDay','lastQuizDay'])s[key]=/^\d{4}-\d{2}-\d{2}$/.test(raw[key]||'')?raw[key]:'';
 s.quietMotion=raw.quietMotion===true;return s;
}
export const currentIndex=s=>Math.min(s.completed.length,lessons.length);
export const canOpen=(s,index)=>Number.isInteger(index)&&index>=0&&index<lessons.length&&(s.completed.includes(lessons[index].id)||(index<=currentIndex(s)&&stageUnlocked(s,stageForLesson(lessons[index].id))));
export const isTaught=(s,l)=>(s.seen[l.id]||0)>=l.pages.length;
export function markRead(s,l,index){if(canOpen(s,lessons.indexOf(l))&&index===(s.seen[l.id]||0))s.seen[l.id]=index+1;}
export function recordAnswer(s,l,id,correct){
 if(!canOpen(s,lessons.indexOf(l))||!isTaught(s,l)||!l.concepts.some(c=>c.id===id))return false;
 const key=l.id+':'+id;s.attempts[key]=(Number(s.attempts[key])||0)+1;s.mastery[l.id]??=[];
 if(correct&&!s.mastery[l.id].includes(id))s.mastery[l.id].push(id);
 if(l.concepts.every(c=>s.mastery[l.id].includes(c.id))&&lessons[currentIndex(s)]?.id===l.id){s.completed.push(l.id);s.lastLessonDay=localDay();return true;}return false;
}
export function recordCheckpoint(s,stage,id,correct){
 if(!stageUnlocked(s,stage)||!stageReady(s,stage)||!stage.checks.some(c=>c.id===id))return null;
 const key='stage:'+stage.id+':'+id;s.attempts[key]=(Number(s.attempts[key])||0)+1;s.checkpointMastery[stage.id]??=[];
 if(correct&&!s.checkpointMastery[stage.id].includes(id))s.checkpointMastery[stage.id].push(id);
 if(stage.checks.every(c=>s.checkpointMastery[stage.id].includes(c.id))&&!s.stagePassed.includes(stage.id)){
  s.stagePassed.push(stage.id);s.lastLessonDay=localDay();return awardCard(s,'stage:'+stage.id);
 }return null;
}
export function nextQuestion(s,l){const c=l.concepts.find(x=>!s.mastery[l.id]?.includes(x.id));if(!c)return null;const n=Number(s.attempts[l.id+':'+c.id])||0;return {...c.variants[n%c.variants.length],conceptId:c.id};}
export function localDay(date=new Date()){const pad=n=>String(n).padStart(2,'0');return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;}
export function dailyQuestion(s,day=localDay()){
 const taught=lessons.filter(l=>isTaught(s,l));if(!taught.length)return null;
 const hash=[...day].reduce((a,c)=>a*31+c.charCodeAt(0),0)>>>0,l=taught[hash%taught.length],c=l.concepts[hash%l.concepts.length];
 return {lesson:l,question:{...c.variants[hash%c.variants.length],conceptId:c.id},key:day+':quiz',day};
}
export function celebrateDay(s,day=localDay()){if(!s.days.includes(day))s.days.push(day);}
