const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const assets=path.join(__dirname,'../app/src/main/assets');const messages=[];
function client(name){
 const nodes={};const node=s=>nodes[s]||(nodes[s]={innerHTML:'',textContent:'',value:name,classList:{add(){},remove(){}},disabled:false});
 const context=vm.createContext({console,crypto:require('node:crypto').webcrypto,Uint32Array,setTimeout:()=>1,clearTimeout(){},localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:node,addEventListener(){}},confirm:()=>true});
 context.window=context;context.scrollTo=()=>{};context.Android={send:raw=>messages.push({from:name,raw}),host(){},disconnect(){},tap(){}};
 for(const f of ['poker.js','compare.js','app.js','pip.js'])vm.runInContext(fs.readFileSync(path.join(assets,f),'utf8'),context);
 const run=s=>vm.runInContext(s,context);run(`profile.name=${JSON.stringify(name)};profile.game='build'`);
 return {context,run};
}
const host=client('Nicole'),guest=client('Owen');
function flush(){let safety=0;while(messages.length){assert(++safety<100);const m=messages.shift(),to=m.from==='Nicole'?guest:host;assert(m.raw.length<16384);to.context.nativeEvent({type:'message',data:JSON.parse(m.raw)});}}
host.context.nativeEvent({type:'connected',role:'host'});guest.context.nativeEvent({type:'connected',role:'guest'});flush();
assert.equal(host.run('view.round'),1);assert.equal(guest.run('view.round'),1);assert.equal(guest.run('view.me'),1);
assert.equal(guest.run('view.hole.length'),5);assert.equal(guest.run('view.result'),null);assert.equal(guest.run('view.allHoles'),null);
const hidden=JSON.parse(host.run('JSON.stringify(room.deal.hole[0])')),gview=JSON.parse(guest.run('JSON.stringify(view)'));
assert(!gview.hole.some(c=>hidden.includes(c)),'host hole cards not sent to guest');
const id=host.run('room.id');
host.context.nativeEvent({type:'message',data:{v:2,type:'select',id,round:1,cards:hidden}});assert.equal(host.run('room.chosen[1]'),null,'guest cannot use host cards');
host.context.nativeEvent({type:'message',data:{v:2,type:'select',id,round:99,cards:[]}});assert.equal(host.run('room.chosen[1]'),null,'stale round ignored');
for(let round=1;round<=10;round++){
 const gBest=JSON.parse(guest.run("JSON.stringify(P.best(view.hole,view.board,view.mode).cards)"));
 host.context.nativeEvent({type:'message',data:{v:2,type:'select',id,round,cards:gBest}});flush();
 assert.equal(host.run('view.phase'),'picking');assert.equal(host.run('view.locked[1]'),true);assert.equal(host.run('view.result'),null);
 host.run('acceptSelection(0,P.best(room.deal.hole[0],room.deal.board,room.mode).cards)');flush();
 assert.equal(guest.run('view.phase'),'reveal');assert.equal(guest.run('view.allHoles.length'),2);
 assert.equal(host.run('JSON.stringify(view.players)'),guest.run('JSON.stringify(view.players)'));
 const points=host.run('JSON.stringify(room.players)');host.context.nativeEvent({type:'message',data:{v:2,type:'select',id,round,cards:gBest}});assert.equal(host.run('JSON.stringify(room.players)'),points,'duplicates do not rescore');
 if(round<10){host.run('startRound()');flush();assert.equal(guest.run('view.round'),round+1);assert.equal(guest.run('view.result'),null);}
}
for(let i=0;i<2;i++){assert(host.run(`room.players[${i}].points>=10`));assert(host.run(`room.players[${i}].points<=20`));}
host.run('room=newRoom("holdem",room.players.map(p=>p.name));startRound()');flush();assert.equal(guest.run('view.mode'),'holdem');assert.equal(guest.run('view.hole.length'),2);assert.equal(guest.run('view.players[0].points'),0);
host.context.nativeEvent({type:'disconnected',message:'Connection lost'});assert.equal(host.run('transport'),false);assert.equal(host.run('notice'),'Connection lost');
console.log('Session checks passed: two peers, private snapshots, invalid/stale/duplicate selections, 10 synced rounds, rematch, disconnect.');
