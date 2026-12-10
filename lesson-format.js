export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
export function lessonMarkup(text,terms=[]){
 const keywords=[...new Set(terms.filter(t=>typeof t==='string'&&t.length>1))].sort((a,b)=>b.length-a.length),rx=keywords.length?new RegExp('\\b('+keywords.map(regexEscape).join('|')+')\\b','gi'):null;
 return String(text??'').split(/(\*\*[^*]+\*\*)/).map(part=>part.startsWith('**')?'<strong class="lesson-keyword">'+escapeHTML(part.slice(2,-2))+'</strong>':rx?escapeHTML(part).replace(rx,'<strong class="lesson-keyword">$1</strong>'):escapeHTML(part)).join('').split(/\n\n+/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('');
}
