'use strict';
// Pip lives in a safe-area inset layer. Store relative coordinates so a saved
// spot also fits a smaller screen, a rotated phone or an open keyboard.
(()=>{
 const pip=document.querySelector('#pip-helper');
 if(!pip||!pip.addEventListener)return;
 const area=pip.parentElement,key='high-five-pip-position';
 let position=null,gesture=null,suppressClick=false;
 const clamp=n=>Math.max(0,Math.min(1,n));
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))position={x:clamp(p.x),y:clamp(p.y)};}catch(_){}
 function bounds(){return {x:Math.max(0,area.clientWidth-pip.offsetWidth),y:Math.max(0,area.clientHeight-pip.offsetHeight)};}
 function paint(){if(!position)return;const b=bounds();pip.style.left=(position.x*b.x)+'px';pip.style.top=(position.y*b.y)+'px';pip.style.right='auto';pip.style.bottom='auto';}
 function save(){try{localStorage.setItem(key,JSON.stringify(position));}catch(_){} }
 pip.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  suppressClick=false;
  const r=pip.getBoundingClientRect(),a=area.getBoundingClientRect();
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left-a.left,top:r.top-a.top,moved:false};
  pip.setPointerCapture(e.pointerId);
 });
 pip.addEventListener('pointermove',e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.moved&&Math.hypot(dx,dy)<8)return;
  gesture.moved=true;pip.classList.add('is-dragging');
  const b=bounds();position={x:b.x?clamp((gesture.left+dx)/b.x):0,y:b.y?clamp((gesture.top+dy)/b.y):0};paint();
 });
 function finish(e){if(!gesture||e.pointerId!==gesture.id)return;suppressClick=gesture.moved;if(gesture.moved)save();gesture=null;pip.classList.remove('is-dragging');}
 pip.addEventListener('pointerup',finish);
 pip.addEventListener('pointercancel',finish);
 pip.addEventListener('lostpointercapture',finish);
 pip.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;e.preventDefault();e.stopImmediatePropagation();}},true);
 pip.addEventListener('keydown',e=>{
  const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];if(!delta)return;e.preventDefault();
  const b=bounds();position=position||{x:1,y:1};position={x:b.x?clamp(position.x+delta[0]/b.x):0,y:b.y?clamp(position.y+delta[1]/b.y):0};paint();save();
 });
 window.addEventListener('resize',paint);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',paint);
 paint();
})();
