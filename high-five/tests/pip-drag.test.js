const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../app/src/main/assets/pip-drag.js'),'utf8');
function setup(saved){
 const handlers={},windowHandlers={},storage={value:saved};
 const area={clientWidth:366,clientHeight:768,getBoundingClientRect:()=>({left:12,top:12})};
 const pip={parentElement:area,offsetWidth:76,offsetHeight:80,style:{},classList:{add(){},remove(){}},setPointerCapture(){},addEventListener:(type,fn)=>handlers[type]=fn,getBoundingClientRect:()=>({left:12+(pip.style.left?parseFloat(pip.style.left):290),top:12+(pip.style.top?parseFloat(pip.style.top):688)})};
 const c={document:{querySelector:()=>pip},localStorage:{getItem:()=>storage.value,setItem:(key,value)=>storage.value=value},window:{addEventListener:(type,fn)=>windowHandlers[type]=fn}};vm.runInNewContext(source,c);
 const event=(type,extra={})=>{const e={isPrimary:true,button:0,pointerId:1,clientX:330,clientY:740,detail:1,preventDefault(){this.prevented=true},stopImmediatePropagation(){this.stopped=true},...extra};handlers[type](e);return e;};
 return {pip,area,event,storage,resize:()=>windowHandlers.resize()};
}
const p=setup();p.event('pointerdown');p.event('pointermove',{clientX:328,clientY:738});p.event('pointerup');assert(!p.event('click').stopped,'tap opens help');assert.equal(p.storage.value,undefined);
p.event('pointerdown');p.event('pointermove',{clientX:100,clientY:150});p.event('pointerup');assert(p.event('click').stopped,'drag cannot open help');const saved=p.storage.value;assert(saved);assert.equal(parseFloat(p.pip.style.left),60);assert.equal(parseFloat(p.pip.style.top),98);
const reload=setup(saved);assert.equal(reload.pip.style.left,p.pip.style.left);assert.equal(reload.pip.style.top,p.pip.style.top);
reload.area.clientWidth=200;reload.area.clientHeight=300;reload.resize();assert(parseFloat(reload.pip.style.left)<=124);assert(parseFloat(reload.pip.style.top)<=220);
p.event('pointerdown');p.event('pointermove',{clientX:-2000,clientY:-2000});p.event('pointerup');assert.equal(p.pip.style.left,'0px');assert.equal(p.pip.style.top,'0px');
p.event('pointerdown',{clientX:20,clientY:20});p.event('pointermove',{clientX:3000,clientY:3000});p.event('pointercancel');assert.equal(p.pip.style.left,'290px');assert.equal(p.pip.style.top,'688px');
p.event('pointerdown');p.event('pointerup');assert(!p.event('click').stopped,'fresh tap after cancel opens help');
assert(p.event('keydown',{key:'ArrowLeft'}).prevented);assert.equal(p.pip.style.left,'274px');assert(!p.event('click',{detail:0}).stopped,'keyboard activation opens help');
assert.doesNotThrow(()=>setup('invalid json'));assert.doesNotThrow(()=>setup('{"x":null,"y":"bad"}'));
const outside=setup('{"x":-4,"y":2}');assert.equal(outside.pip.style.left,'0px');assert.equal(outside.pip.style.top,'688px');
console.log('Pip drag passed: taps, drag click suppression, saved position, resized bounds, edges, cancellation, keyboard and corrupt storage.');
