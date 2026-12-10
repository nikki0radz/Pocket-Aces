import {courseStageSpecs} from './course.js';
import {lessons} from './data.js';
export const stages=courseStageSpecs.map((spec,index)=>{
 const candidates=[];for(let n=0;n<3;n++)for(const id of spec.lessonIds){const lesson=lessons.find(l=>l.id===id),concept=lesson.concepts[n];if(!concept)continue;const [q,alt]=concept.variants;candidates.push({...q,id:id+':'+concept.id,lessonId:id,alternate:[alt.prompt,alt.options,alt.answer,alt.cards],alternateExplanation:alt.explanation});}
 if(candidates.length<5){const original=candidates[0],[prompt,options,answer,cards]=original.alternate;candidates.push({...original,id:original.id+':review',prompt,options,answer,cards,explanation:original.alternateExplanation,alternate:[original.prompt,original.options,original.answer,original.cards],alternateExplanation:original.explanation});}
 return {...spec,reward:index!==0,checks:candidates.slice(0,5)};
});
export const worlds=['Cards into hands','The complete ranking ladder','Shared cards and chip choices','Opening round to showdown','Starting choices and draws','Price, action and pots','Tournaments to deeper reasoning'].map((title,i)=>({title,subtitle:['From a single card to your first patterns','Finish every hand type, then compare equals','Build five cards and understand your options','Follow each round in the order it happens','Put new ideas to work in practical situations','Separate useful numbers from guesses','Read a stream, then build advanced reasoning'][i],start:i*3,end:Math.min(i*3+3,stages.length)}));
export const stageForLesson=id=>stages.find(s=>s.lessonIds.includes(id));
export const stageReady=(s,stage)=>!!stage&&stage.lessonIds.every(id=>s.completed.includes(id));
export const currentStage=s=>stages.find(st=>!s.stagePassed?.includes(st.id))||null;
export const stageUnlocked=(s,stage)=>!!stage&&stages.includes(stage)&&stages.slice(0,stages.indexOf(stage)).every(st=>s.stagePassed?.includes(st.id));
export function checkpointQuestion(s,stage){const q=stage.checks.find(c=>!s.checkpointMastery?.[stage.id]?.includes(c.id));if(!q)return null;const n=Number(s.attempts?.['stage:'+stage.id+':'+q.id])||0;if(n%2&&q.alternate){const [prompt,options,answer,cards]=q.alternate;return {...q,prompt,options,answer,cards,explanation:q.alternateExplanation||q.explanation};}return {...q};}
export function nextTask(s){const stage=currentStage(s);if(!stage)return {kind:'done',title:'Your Hold’em course is complete'};const lesson=lessons.find(l=>stage.lessonIds.includes(l.id)&&!s.completed.includes(l.id));return lesson?{kind:'lesson',stage,lesson,title:lesson.title}:{kind:'checkpoint',stage,title:'Stage '+(stages.indexOf(stage)+1)+' practical quiz'};}
