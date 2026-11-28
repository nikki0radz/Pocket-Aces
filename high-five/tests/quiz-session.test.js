const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const assets=path.join(__dirname,'../app/src/main/assets');let messages=[];
function player(name){const nodes={},listeners={};const node=s=>nodes[s]||(nodes[s]={innerHTML:'',textContent:'',value:name,classList:{add(){},remove(){}},disabled:false});
 const c=vm.createContext({console,crypto:require('node:crypto').webcrypto,Uint32Array,setTimeout:()=>1,clearTimeout(){},localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:node,addEventListener:(event,fn)=>listeners[event]=fn},confirm:()=>true});
 c.window=c;c.scrollTo=()=>{};c.Android={send:raw=>messages.push({from:name,raw}),host(){},disconnect(){},tap(){},quit(){}};
 for(const f of ['poker.js','compare.js','table-practice.js','app.js','pip.js'])vm.runInContext(fs.readFileSync(path.join(assets,f),'utf8'),c);
 const run=s=>vm.runInContext(s,c);run(`profile.name=${JSON.stringify(name)}`);
 const click=(kind,value)=>listeners.click({target:{closest:selector=>selector===`[data-${kind.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}]`?{dataset:{[kind]:value},disabled:false}:null}});
 return {c,run,click,node};
}
for(const game of ['faceoff','kickers','holdemQuiz','omahaQuiz']){
 const a=player('Nicole');assert(a.node('#app').innerHTML.includes('Five-card Faceoff'));
 a.click('game',game);a.click('do','solo');assert.equal(a.run('view.game'),game);assert.equal(a.run('view.phase'),'picking');assert(a.node('#app').innerHTML.includes('Hand A'));
 for(let round=1;round<=10;round++){
  const correct=a.run('C.solve(room.deal,room.game).winner');
  a.click('answer',correct);assert.equal(a.run('view.phase'),'picking','choosing alone does not reveal answer');a.click('do','lock');assert.equal(a.run('view.phase'),'reveal');assert.equal(a.run('view.result.correct[0]'),true);assert.equal(a.run('view.players[0].points'),round);
  assert(a.node('#app').innerHTML.includes('Good read'));a.click('do','review');assert(a.node('#overlay').innerHTML.includes('The whole picture'));a.click('do','close');
  if(round<10)a.click('do','next');
 }
 assert(a.node('#app').innerHTML.includes('10 out of 10'));a.click('do','next');assert.equal(a.run('view.round'),1);assert.equal(a.run('view.players[0].points'),0);
 const correct=a.run('C.solve(room.deal,room.game).winner');a.click('answer',correct==='a'?'b':'a');a.click('do','lock');assert.equal(a.run('view.players[0].points'),0);assert(a.node('#app').innerHTML.includes('Let’s untangle it'));
}
for(const game of ['faceoff','kickers','holdemQuiz','omahaQuiz']){
 messages=[];const a=player('Nicole'),b=player('Owen');a.run(`profile.game=${JSON.stringify(game)}`);
 const flush=()=>{let n=0;while(messages.length){assert(++n<60);const m=messages.shift();assert(m.raw.length<16384);(m.from==='Nicole'?b:a).c.nativeEvent({type:'message',data:JSON.parse(m.raw)});}};
 a.c.nativeEvent({type:'connected',role:'host'});b.c.nativeEvent({type:'connected',role:'guest'});flush();assert.equal(b.run('view.game'),game);
 for(let round=1;round<=10;round++){
  const correct=a.run('C.solve(room.deal,room.game).winner'),wrong=correct==='a'?'b':'a',id=a.run('room.id');
  a.c.nativeEvent({type:'message',data:{v:2,type:'answer',id,round:99,answer:correct}});assert.equal(a.run('room.chosen[1]'),null);
  a.c.nativeEvent({type:'message',data:{v:2,type:'answer',id,round,answer:'not-valid'}});assert.equal(a.run('room.chosen[1]'),null);
  b.click('answer',wrong);b.click('do','lock');flush();assert.equal(a.run('view.phase'),'picking');assert.equal(a.run('view.result'),null);assert(!a.run('JSON.stringify(view)').includes('answers'),'peer answer stays private');
  a.click('answer',correct);a.click('do','lock');flush();assert.equal(b.run('view.phase'),'reveal');assert.equal(a.run('JSON.stringify(view.result)'),b.run('JSON.stringify(view.result)'));assert.equal(a.run('view.players[0].points'),round);assert.equal(a.run('view.players[1].points'),0);
  a.c.nativeEvent({type:'message',data:{v:2,type:'answer',id,round,answer:correct}});assert.equal(a.run('view.players[1].points'),0,'duplicates cannot change scoring');
  if(round<10){a.click('do','next');flush();}
 }
 a.click('do','next');flush();assert.equal(b.run('view.round'),1);assert.equal(b.run('view.players[0].points'),0);assert.equal(b.run('view.game'),game);
}
const old=player('Nicole');old.c.nativeEvent({type:'connected',role:'host'});old.c.nativeEvent({type:'message',data:{v:1,type:'hello',name:'Owen'}});assert(old.run('notice').includes('Update High Five on both phones'));
console.log('Quiz sessions passed: four solo games and four Bluetooth-simulated games, 80 rounds through click handlers, scoring, hidden answers, rematches, wrong answers, invalid/stale/duplicate messages, old-app warning.');

const helper=player('Nicole');helper.click('do','pip');assert(helper.node('#overlay').innerHTML.includes('Best hands, strongest first'));
helper.click('do','pip-ranks');assert.equal((helper.node('#overlay').innerHTML.match(/class="guide-row"/g)||[]).length,10);
helper.click('do','pip-kickers');assert(helper.node('#overlay').innerHTML.includes('ace beats king'));
helper.click('do','updates');assert(helper.node('#overlay').innerHTML.includes('design updates')===false);assert(helper.node('#overlay').innerHTML.includes('Check now'));
helper.click('do','solo');let html=helper.node('#app').innerHTML;assert(html.indexOf('data-answer="a"')<html.indexOf('data-answer="tie"'));assert(html.indexOf('data-answer="tie"')<html.indexOf('data-answer="b"'));assert(!html.includes('class="quiz-answer"'));
helper.click('answer','a');assert(helper.node('#app').innerHTML.includes('is-selected'));helper.click('answer','tie');assert.equal(helper.run('answer'),'tie');
helper.click('do','pip-hint');assert(helper.node('#overlay').innerHTML.includes('A nudge, not the answer.'));assert.equal(helper.run('view.phase'),'picking');assert.equal(helper.run('view.result'),null);
helper.run('window.Android.applyUpdate=()=>{window.applied=(window.applied||0)+1;}');helper.run('handleContentUpdate({state:"ready",revision:4,message:"ready"})');assert.equal(helper.run('window.applied||0'),0,'never update during a hand');helper.run('home(true)');assert.equal(helper.run('window.applied'),1,'apply when safely home');
console.log('Pip and redesign checks passed: guide examples, context hints without solutions, direct hand/tie selection, home-only update application.');

const table=player('Nicole');table.click('game','tablePractice');assert(table.node('#app').innerHTML.includes('Players at the table'));assert(!table.node('#app').innerHTML.includes('data-do="online"'));
table.click('tableCount','6');table.click('tableBoard','3');table.click('do','solo');assert.equal(table.run('view.deal.hole.length'),6);assert.equal(table.run('view.deal.board.length'),3);assert.equal(table.run('view.game'),'tablePractice');
for(let round=1;round<=10;round++){
 const winners=JSON.parse(table.run('JSON.stringify(TablePractice.solve(view.deal).winners)'));
 for(const index of winners)table.click('seat',String(index));table.click('do','table-check');assert.equal(table.run('view.result.correct'),true);assert.equal(table.run('view.points'),round);
 table.click('do','table-check');assert.equal(table.run('view.points'),round,'checking twice cannot rescore');table.click('do','pip-result');assert(table.node('#overlay').innerHTML.includes('Here’s what decided it.'));table.click('do','close');
 table.click('do','table-next');assert.equal(table.run('view.round'),round===10?1:round+1);table.click('do','table-next');assert.equal(table.run('view.round'),round===10?1:round+1,'double next cannot skip');
}
assert.equal(table.run('view.points'),0);table.click('do','pip-hint');assert(table.node('#overlay').innerHTML.includes('three shared cards'));table.run('home(true)');assert.equal(table.run('TablePractice.active()'),false);
console.log('Table Reader UI passed: player/board setup, 10 rounds, multi-winner selection, scoring, duplicate controls, rematch, Pip hints/results and leaving.');

// Android lacks WebChromeClient confirmation dialogs. Home uses an app sheet.
for(const game of ['build','faceoff','kickers','holdemQuiz','omahaQuiz','tablePractice']){
 const p=player('Nicole');p.c.confirm=()=>{throw Error('Do not use WebView confirm');};
 p.click('game',game);p.click('do','solo');const before=p.run('JSON.stringify(view)');
 p.click('do','home');assert.equal(p.run('screen'),'game');assert(p.node('#overlay').innerHTML.includes('Leave game'));
 p.click('do','close');assert.equal(p.run('JSON.stringify(view)'),before,'cancel preserves exact hand and score');
 p.c.backAction();assert(p.node('#overlay').innerHTML.includes('Leave game'));
 p.click('do','leave-game');assert.equal(p.run('screen'),'home');assert.equal(p.run('view'),null);assert.equal(p.run('room'),null);assert.equal(p.node('#overlay').innerHTML,'');assert.equal(p.run('TablePractice.active()'),false);
}
for(const mode of ['bluetooth','internet']){
 const p=player('Nicole');p.click('do','solo');p.run('window.left=0;window.disconnected=0;Android.disconnect=()=>{disconnected++}');
 if(mode==='bluetooth')p.run('transport=true');else p.run('window.NetworkPlay={active:()=>true,leave:()=>{left++},codeHtml:()=>""}');
 messages=[];p.click('do','home');assert.equal(p.run('disconnected'),0);assert.equal(p.run('left'),0);
 p.click('do','leave-game');assert.equal(p.run('disconnected'),1);assert.equal(p.run('transport'),false);
 if(mode==='bluetooth')assert(messages.some(m=>JSON.parse(m.raw).type==='leave'));else assert.equal(p.run('left'),1);
}
console.log('Home regression passed: six games, cancel preserves hand, app Back, confirmed exit, Bluetooth leave and internet stop.');
