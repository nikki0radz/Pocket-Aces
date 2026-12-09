export const prefsKey='pocket-aces-settings-v1';
export const defaultPrefs=()=>({theme:'system',dailyQuizLength:5,lessonReminder:false,quizReminder:false,lessonTime:'18:00',quizTime:'19:00'});
export function cleanPrefs(raw){const p=defaultPrefs();if(!raw||typeof raw!=='object')return p;p.dailyQuizLength=raw.dailyQuizLength===10?10:5;p.theme=['light','dark','system'].includes(raw.theme)?raw.theme:'system';for(const k of ['lessonReminder','quizReminder'])p[k]=raw[k]===true;for(const k of ['lessonTime','quizTime'])if(/^([01]\d|2[0-3]):[0-5]\d$/.test(raw[k]||''))p[k]=raw[k];return p;}
export function loadPrefs(){try{return cleanPrefs(JSON.parse(localStorage.getItem(prefsKey)));}catch{return defaultPrefs();}}
export function storePrefs(p){localStorage.setItem(prefsKey,JSON.stringify(cleanPrefs(p)));}
export function resolveTheme(mode,systemDark){return mode==='dark'||(mode==='system'&&systemDark)?'dark':'light';}
