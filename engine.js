import {lessonVisualQuestion} from './poker.js';
import {cleanDailyRuns,dailyBank} from './daily-quiz.js';
import {lessons} from './data.js';
import {awardCard,restoreRewards} from './collection.js';
import {stages,stageForLesson,stageUnlocked,stageReady} from './stages.js';
export const storageKey='pocket-aces-v1';
export const emptyState=()=>({version:1,courseVersion:3,courseNoticeDismissed:false,completed:[],rewards:{},stagePassed:[],checkpointMastery:{},seen:{},mastery:{},attempts:{},daily:{},days:[],lastLessonDay:'',lastQuizDay:'',quietMotion:false,rewardPolicy:2,dailyPolicy:3,dailyRuns:{},future:{completed:[],stagePassed:[],seen:{},mastery:{},rewards:{},checkpointMastery:{}}});
export function normalizeState(raw){
 const s=emptyState();if(!raw||raw.version!==1)return s;
 const prior=raw.future&&typeof raw.future==='object'?raw.future:{};
 const ids=value=>Array.isArray(value)?value.filter(id=>typeof id==='string'&&/^[a-z][a-z0-9:-]{0,80}$/.test(id)).slice(0,150):[];
 const merged={...raw,completed:[...ids(raw.completed),...ids(prior.completed)],stagePassed:[...ids(raw.stagePassed),...ids(prior.stagePassed)],seen:{...prior.seen,...raw.seen},mastery:{...prior.mastery,...raw.mastery},checkpointMastery:{...prior.checkpointMastery,...raw.checkpointMastery}};
 if(raw.rewards!==undefined||prior.rewards!==undefined)merged.rewards={...prior.rewards,...raw.rewards};
 const newIds=new Set(lessons.slice(5).map(l=>l.id));
 const oldCourse=raw.courseVersion!==3&&![...merged.completed,...Object.keys(merged.seen),...Object.keys(merged.mastery)].some(id=>newIds.has(id));
 if(oldCourse){
  const basics=['deck','red','black','read','ranks'];
  merged.completed=merged.completed.filter(id=>basics.includes(id)||!lessons.some(l=>l.id===id));
  merged.courseVersion=3;
  if(basics.every(id=>merged.completed.includes(id))){merged.stagePassed.push(stages[0].id);merged.checkpointMastery[stages[0].id]=stages[0].checks.map(q=>q.id);}
 }
 raw=merged;s.courseNoticeDismissed=raw.courseNoticeDismissed===true;
 const knownLessons=new Set(lessons.map(l=>l.id)),knownStages=new Set(stages.map(st=>st.id));
 const keep=(object,predicate)=>Object.fromEntries(Object.entries(object||{}).filter(([id])=>predicate(id)).slice(0,150));
 const futureReward=id=>id.startsWith('stage:')?!knownStages.has(id.slice(6)):!knownLessons.has(id);
 s.future={completed:[...new Set(raw.completed.filter(id=>!knownLessons.has(id)))],stagePassed:[...new Set(raw.stagePassed.filter(id=>!knownStages.has(id)))],seen:keep(raw.seen,id=>!knownLessons.has(id)),mastery:keep(raw.mastery,id=>!knownLessons.has(id)),checkpointMastery:keep(raw.checkpointMastery,id=>!knownStages.has(id)),rewards:keep(raw.rewards,futureReward)};
 const list=raw.completed;
 for(const l of lessons){if(list.includes(l.id))s.completed.push(l.id);else break;}
 for(const l of lessons){s.seen[l.id]=s.completed.includes(l.id)?l.pages.length:Math.max(0,Math.min(l.pages.length,Number(raw.seen?.[l.id])||0));s.mastery[l.id]=Array.isArray(raw.mastery?.[l.id])?l.concepts.filter(c=>raw.mastery[l.id].includes(c.id)).map(c=>c.id):[];}
 for(const stage of stages){s.checkpointMastery[stage.id]=stage.checks.filter(c=>raw.checkpointMastery?.[stage.id]?.includes(c.id)).map(c=>c.id);if(stageUnlocked(s,stage)&&stageReady(s,stage)&&raw.stagePassed?.includes(stage.id)&&s.checkpointMastery[stage.id].length===stage.checks.length)s.stagePassed.push(stage.id);}
 const keys=[...s.completed,...s.stagePassed.map(id=>'stage:'+id)];
 s.rewards=restoreRewards(keys,raw.rewards,raw.rewardPolicy===2);
 for(const [id,card] of Object.entries(s.future.rewards))if(!Object.values(s.rewards).includes(card)&&typeof card==='string'&&/^(?:[2-9]|10|J|Q|K|A)[♥♦♣♠]$/.test(card))s.rewards[id]=card;
 for(const stage of stages)if(!s.stagePassed.includes(stage.id)&&s.checkpointMastery[stage.id].length===stage.checks.length)s.checkpointMastery[stage.id].pop();
 s.attempts=raw.attempts&&typeof raw.attempts==='object'?raw.attempts:{};s.daily=raw.daily&&typeof raw.daily==='object'?raw.daily:{};
 s.days=Array.isArray(raw.days)?[...new Set(raw.days.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)))].slice(-365):[];
 for(const key of ['lastLessonDay','lastQuizDay'])s[key]=/^\d{4}-\d{2}-\d{2}$/.test(raw[key]||'')?raw[key]:'';
 s.dailyRuns=cleanDailyRuns(s,raw.dailyRuns);if(raw.dailyPolicy!==3)s.lastQuizDay='';s.dailyPolicy=3;
 s.quietMotion=raw.quietMotion===true;return s;
}
export const currentIndex=s=>Math.min(s.completed.length,lessons.length);
export const canOpen=(s,index)=>Number.isInteger(index)&&index>=0&&index<lessons.length&&(s.completed.includes(lessons[index].id)||(index<=currentIndex(s)&&stageUnlocked(s,stageForLesson(lessons[index].id))));
export const isTaught=(s,l)=>(s.seen[l.id]||0)>=l.pages.length;
export function markRead(s,l,index){if(canOpen(s,lessons.indexOf(l))&&index===(s.seen[l.id]||0)&&l.concepts.slice(0,index).every(c=>s.mastery[l.id]?.includes(c.id)))s.seen[l.id]=index+1;}
export function recordAnswer(s,l,id,correct){
 const ci=l.concepts.findIndex(c=>c.id===id);if(!canOpen(s,lessons.indexOf(l))||ci<0||(s.seen[l.id]||0)<=ci||!l.concepts.slice(0,ci).every(c=>s.mastery[l.id]?.includes(c.id)))return false;
 const key=l.id+':'+id;s.attempts[key]=(Number(s.attempts[key])||0)+1;s.mastery[l.id]??=[];
 if(correct&&!s.mastery[l.id].includes(id))s.mastery[l.id].push(id);
 if(isTaught(s,l)&&l.concepts.every(c=>s.mastery[l.id].includes(c.id))&&lessons[currentIndex(s)]?.id===l.id){s.completed.push(l.id);s.lastLessonDay=localDay();return true;}return false;
}
export function recordCheckpoint(s,stage,id,correct){
 if(!stageUnlocked(s,stage)||!stageReady(s,stage)||!stage.checks.some(c=>c.id===id))return null;
 const key='stage:'+stage.id+':'+id;s.attempts[key]=(Number(s.attempts[key])||0)+1;s.checkpointMastery[stage.id]??=[];
 if(correct&&!s.checkpointMastery[stage.id].includes(id))s.checkpointMastery[stage.id].push(id);
 if(stage.checks.every(c=>s.checkpointMastery[stage.id].includes(c.id))&&!s.stagePassed.includes(stage.id)){
  s.stagePassed.push(stage.id);s.lastLessonDay=localDay();return stage.reward?awardCard(s,'stage:'+stage.id):null;
 }return null;
}
export function nextQuestion(s,l){const c=l.concepts.find((x,i)=>i<(s.seen[l.id]||0)&&!s.mastery[l.id]?.includes(x.id));if(!c)return null;const n=Number(s.attempts[l.id+':'+c.id])||0;return {...(lessonVisualQuestion(l,l.concepts.indexOf(c),n)||c.variants[n%c.variants.length]),conceptId:c.id};}
export function localDay(date=new Date()){const pad=n=>String(n).padStart(2,'0');return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;}
export function dailyQuestion(s,day=localDay()){const bank=dailyBank(s);if(!bank.length)return null;const question=bank[0];return {lesson:lessons.find(l=>l.id===question.lessonId),question,key:day+':quiz',day};}
export function celebrateDay(s,day=localDay()){if(!s.days.includes(day))s.days.push(day);}
