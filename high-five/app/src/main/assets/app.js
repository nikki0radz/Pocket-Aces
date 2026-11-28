'use strict';
const $=s=>document.querySelector(s),P=Poker,C=Compare;
let profile={name:'Nicole',mode:'omaha',game:'faceoff',tablePlayers:4,tableBoard:0};try{Object.assign(profile,JSON.parse(localStorage.getItem('highfive-profile')||'{}'));}catch(e){}
profile.game=(C.games[profile.game]||profile.game==='tablePractice')?profile.game:'faceoff';profile.tablePlayers=Number.isInteger(profile.tablePlayers)&&profile.tablePlayers>=2&&profile.tablePlayers<=9?profile.tablePlayers:4;profile.tableBoard=[0,3,4,5].includes(profile.tableBoard)?profile.tableBoard:0;profile.mode=profile.mode==='holdem'?'holdem':'omaha';profile.name=String(profile.name||'Player').slice(0,20);
let screen='home',role='solo',room=null,view=null,picked=[],locked=false,connection='',devices=[],transport=false,notice='',revealTimer=null,helloTimer=null,toastTimer=null,answer=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modeName=m=>m==='holdem'?"Hold’em":'5-card Omaha';
function gameList(){return {...C.games,...(window.TablePractice?{tablePractice:TablePractice.meta}:{})};}
function saveProfile(){profile.name=($('#name')?.value||profile.name||'Player').trim().slice(0,20)||'Player';try{localStorage.setItem('highfive-profile',JSON.stringify(profile));}catch(e){}}
function native(method,arg){if(window.Android&&typeof Android[method]==='function'){arg===undefined?Android[method]():Android[method](arg);return true;}toast('Bluetooth is available in the Android app. Try practice here.');return false;}
function send(data){if(transport)native('send',JSON.stringify({v:2,...data}));}
function toast(t){clearTimeout(toastTimer);$('#toast').textContent=t;$('#toast').classList.remove('hidden');toastTimer=setTimeout(()=>$('#toast').classList.add('hidden'),3600);}
function header(back=false){return `<div class="top">${back?'<button class="back" data-do="home">← Home</button>':'<div class="brand"><span>♠</span>High Five</div>'}<button class="icon" aria-label="How to play and hand rankings" data-do="pip">?</button></div>${window.NetworkPlay?.active()?NetworkPlay.codeHtml():''}`;}
function render(){
 const app=$('#app');
 if(screen==='home')app.innerHTML=header()+`<section class="hero compact"><div class="eyebrow">Your pocket poker playground</div><h1>Who’s got<br><em>the better hand?</em></h1><p class="intro">Spot the winner. Understand the why.<br>Little games for your poker brain.</p></section><section class="panel namepanel"><label class="label" for="name">At the table, you’re…</label><input id="name" maxlength="20" autocomplete="off" value="${esc(profile.name)}" aria-label="Your name"></section><p class="label choose-label">Pick your game</p><div class="game-menu">${Object.entries(gameList()).map(([id,g])=>`<button data-game="${id}" class="game-option ${profile.game===id?'active':''}" aria-pressed="${profile.game===id}"><span class="game-symbol">${g.symbol}</span><span><b>${g.name}</b><small>${g.short}</small></span><span class="game-check">${profile.game===id?'✓':'›'}</span></button>`).join('')}</div>${profile.game==='tablePractice'?TablePractice.setup():''}${profile.game==='build'?`<div class="modes"><button data-mode="omaha" class="${profile.mode==='omaha'?'active':''}">5-card Omaha</button><button data-mode="holdem" class="${profile.mode==='holdem'?'active':''}">Hold’em</button></div>`:''}<p class="rule">${esc(gameList()[profile.game].detail)}</p><div class="home-primary"><button class="primary" data-do="solo"><span>Practise on my own</span><span class="arrow">→</span></button>${profile.game==='tablePractice'?'':'<button class="online-entry" data-do="online">Play over the internet <small>Make or join a private room</small></button><div class="actions"><button data-do="host">Host Bluetooth game</button><button class="secondary" data-do="join">Join a game</button></div>'}</div><button class="pocket-link" data-do="pocket">More little lessons with Pip <b>Pocket Aces</b></button><p class="foot">10 rounds · no timer · no betting</p>`;
 else if(screen==='online'&&window.NetworkPlay)NetworkPlay.render();
 else if(screen==='connect')app.innerHTML=header(true)+`<div class="eyebrow">A table for two</div><h1 class="subhead">${role==='host'?'Your table is ready.':'Pull up a chair.'}</h1><p class="connect-tip">Pair your phones in Android Bluetooth settings once. Then one person hosts and the other joins.</p><div class="connection"><span class="status-dot"></span>${esc(connection||'Choose the other phone below.')}</div>${notice?`<div class="warning" role="alert">${esc(notice)}</div>`:''}${role==='guest'?`<p class="label">Paired devices</p>${devices.length?devices.map(d=>`<button class="device" data-address="${esc(d.address)}"><span>${esc(d.name)}</span><span>→</span></button>`).join(''):'<p class="smalltext muted">No paired phones listed yet. Pair in settings, then refresh.</p>'}<button class="quiet" data-do="refresh">↻ Refresh list</button>`:`<section class="panel"><p class="label">Hosting ${esc(C.games[profile.game].name)}</p><p class="smalltext muted">On the other phone: open High Five → Join a game → choose this phone.</p></section><button class="quiet" data-do="retryhost">↻ Restart hosting</button>`}<div class="divider"></div><button class="primary" data-do="pair"><span>Open Bluetooth settings</span><span class="arrow">↗</span></button><p class="foot">On the plane: turn Bluetooth back on after airplane mode, where permitted.</p>`;
 else if(view)renderGame();
}
function cardHtml(id,interactive=true,small=false){const c=P.card(id),selected=picked.includes(id);return `<${interactive?'button':'span'} ${interactive?`data-card="${id}" aria-pressed="${selected}"`:'tabindex="-1"'} class="card ${c.suit===1||c.suit===2?'red':''} ${interactive&&selected?'selected':''}" aria-label="${c.label} ${['clubs','diamonds','hearts','spades'][c.suit]}"><span class="rank">${c.label}</span><span class="suit">${c.symbol}</span><span class="big" aria-hidden="true">${c.symbol}</span></${interactive?'button':'span'}>`;}
function renderGame(){
 const v=view;if(v.game==='tablePractice'){TablePractice.render();return;}if(v.game&&v.game!=='build'){renderQuiz();return;}const myself=v.players[v.me],other=v.players[1-v.me];
 const score=`<div class="scorebar"><span>${esc(myself.name)} <strong>${myself.points}</strong></span><span class="roundpill">ROUND ${v.round} / 10</span><span><strong>${other.points}</strong> ${esc(other.name)}</span></div>`;
 if(v.phase==='reveal'){renderResult(score);return;}
 const h=picked.filter(c=>v.hole.includes(c)).length,b=picked.length-h;
 const valid=P.legal(v.hole,v.board,picked,v.mode);
 let selection=locked?'Hand locked in':picked.length===5?'Five cards, one decision.':`Choose ${5-picked.length} more card${5-picked.length===1?'':'s'}`;
 $('#app').innerHTML=header(true)+score+`<div class="eyebrow">${modeName(v.mode)} · ${role==='solo'?'Practice table':'Bluetooth table'}</div><h1 class="game-title">${locked?'Poker face on.':'What’s your best five?'}</h1><p class="game-sub">${v.mode==='omaha'?'Tap 2 of your cards and 3 from the middle.':'Tap any 5 cards, using yours, the middle, or both.'}</p>${notice?`<div class="warning" role="alert">${esc(notice)}</div>`:''}<section class="table"><div class="rowlabel"><span>The middle · shared cards</span><span class="pill">${v.mode==='omaha'?b+' / 3 picked':'Everyone can use these'}</span></div><div class="cards">${v.board.map(c=>cardHtml(c,!locked)).join('')}</div></section><section class="hole"><div class="rowlabel"><span>Your cards · just for you</span><span class="pill">${v.mode==='omaha'?h+' / 2 picked':'Only you can use these'}</span></div><div class="cards">${v.hole.map(c=>cardHtml(c,!locked)).join('')}</div></section><div class="selection" aria-live="polite"><div><strong>${selection}</strong><small>${locked?'Waiting for both players to lock in.':v.mode==='omaha'?`${h} from your hand + ${b} from the middle`:'Tap a picked card to put it back.'}</small></div><span class="five-dots">${Array.from({length:5},(_,i)=>`<i class="${i<picked.length?'on':''}"></i>`).join('')}</span></div><button class="primary" data-do="lock" ${(!valid||locked||notice)?'disabled':''}><span>${locked?'Locked ✓':'Lock in my five'}</span><span class="arrow">→</span></button><div style="display:flex;justify-content:space-between;margin-top:9px"><button class="quiet" data-do="hint">A little hint?</button><button class="quiet" data-do="clear" ${locked?'disabled':''}>Clear picks</button></div><div id="hint"></div><p class="opponent">${v.locked[1-v.me]?'✓ '+esc(other.name)+' has locked in.':esc(other.name)+' is finding their five…'}</p><p class="foot">1 point for finding your best hand + 1 for winning the showdown.</p>`;
}
function renderResult(score){
 const v=view,me=v.me,opp=1-me,r=v.result,my=r[me],other=r[opp];const cmp=P.compare(my.chosen.score,other.chosen.score),maxed=P.compare(my.chosen.score,my.best.score)===0;
 const title=cmp>0?'That round is yours.':cmp<0?`${esc(v.players[opp].name)} takes it.`:'A perfect tie.';
 const finished=v.round===10;let final='';if(finished){const d=v.players[me].points-v.players[opp].points;final=`<div class="matchover"><h3>${d>0?'You win the match!':d<0?esc(v.players[opp].name)+' wins the match!':'The match is a tie!'}</h3><p>${v.players[me].points}–${v.players[opp].points}. ${d===0?'Rematch? Obviously.':'Ten rounds. A few new poker instincts.'}</p></div>`;}
 function row(index){const x=r[index],isMe=index===me,optimal=P.compare(x.chosen.score,x.best.score)===0;return `<section class="resultpanel"><div class="resultlabel"><b>${isMe?'Your five':esc(v.players[index].name)+'’s five'}</b><span class="tag ${optimal?'':'dim'}">${optimal?'Best hand ✓':'Better hand available'}</span></div><div class="cards mini">${x.chosen.cards.map(c=>cardHtml(c,false,true)).join('')}</div><p class="resultnote"><b>${esc(x.chosen.category)}</b> · ${esc(x.chosen.detail)}<br>+${optimal?1:0} for best hand · +${cmp===0?0:((index===me&&cmp>0)||(index===opp&&cmp<0))?1:0} for showdown</p></section>`;}
 $('#app').innerHTML=header(true)+score+`<div class="outcome"><div class="eyebrow">Cards on the table</div><h2>${title}</h2><p>${esc(P.reason(my.chosen,other.chosen))}</p></div>${notice?`<div class="warning">${esc(notice)}</div>`:''}${row(me)}${maxed?'<div class="bestnote">✦ You found your strongest possible five. Nicely spotted.</div>':`<section class="resultpanel" ><div class="resultlabel"><b>Your strongest possible hand</b><span class="tag">${esc(my.best.category)}</span></div><div class="cards mini">${my.best.cards.map(c=>cardHtml(c,false,true)).join('')}</div><p class="resultnote">You could make ${esc(my.best.detail)}. ${esc(P.reason(my.best,my.chosen))}</p></section>`}${row(opp)}<button class="quiet" data-do="review" style="margin:7px 0">Show all cards from this round ↗</button>${final}<button class="primary" data-do="next" ${notice?'disabled':''}><span>${finished?'Play another match':'Next round'}</span><span class="arrow">→</span></button><p class="progress-note">${role==='guest'?'The host starts the next round.':role==='solo'?'Practice points stay in this match.':'Both players see the same result. The host deals the next round.'}</p>`;
 if(role==='guest'){$('[data-do="next"]').disabled=true;$('[data-do="next"] span').textContent=finished?'Waiting for host’s rematch':'Waiting for the host';}
}
function newRoom(mode,names,game='build'){return {id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),mode,game,players:names.map(name=>({name,points:0})),round:0,phase:'picking',deal:null,chosen:[null,null],result:null};}
function startRound(){clearTimeout(revealTimer);room.round++;room.phase='picking';room.deal=room.game==='build'?P.deal(room.mode):C.generate(room.game,room.round);if(room.game!=='build')room.mode=room.deal.mode;room.chosen=[null,null];room.result=null;publish();if(role==='solo'&&room.game==='build'){const id=room.id,round=room.round;revealTimer=setTimeout(()=>{if(room&&room.id===id&&room.round===round)acceptSelection(1,P.best(room.deal.hole[1],room.deal.board,room.mode).cards);},950);}}
function snapshot(me){const quiz=room.game!=='build';return {id:room.id,game:room.game,mode:room.mode,players:room.players.map(p=>({...p})),round:room.round,phase:room.phase,me,hole:room.deal.hole[me],board:room.deal.board,locked:room.chosen.map(x=>x!==null),result:room.phase==='reveal'?room.result:null,allHoles:quiz||room.phase==='reveal'?room.deal.hole:null};}
function publish(){acceptSnapshot(snapshot(0));if(role==='host')send({type:'state',state:snapshot(1)});}
function acceptSnapshot(s){
 if(!s||!['omaha','holdem'].includes(s.mode)||!Number.isInteger(s.round)||s.round<1||s.round>10||!Array.isArray(s.hole)||!Array.isArray(s.board)||(s.game&&s.game!=='build'?!C.games[s.game]||!Array.isArray(s.allHoles)||s.allHoles.length!==2:s.board.length!==5))return;
 const fresh=!view||view.id!==s.id||view.round!==s.round;
 view=s;screen='game';if(fresh){picked=[];locked=false;answer=null;notice='';}locked=!!s.locked[s.me];render();if(fresh)window.scrollTo(0,0);
}
function acceptSelection(index,cards){
 if(!room||room.phase!=='picking'||room.game!=='build'||room.chosen[index]||!P.legal(room.deal.hole[index],room.deal.board,cards,room.mode))return false;
 room.chosen[index]=cards.slice();if(room.chosen.every(Boolean)){
  room.result=[0,1].map(i=>({chosen:P.evaluate(room.chosen[i]),best:P.best(room.deal.hole[i],room.deal.board,room.mode)}));
  const cmp=P.compare(room.result[0].chosen.score,room.result[1].chosen.score);
  room.result.forEach((r,i)=>{room.players[i].points+=(P.compare(r.chosen.score,r.best.score)===0?1:0)+((cmp>0&&i===0)||(cmp<0&&i===1)?1:0);});room.phase='reveal';
 }publish();return true;
}
function selectCard(id){if(!view||view.game!=='build'||view.phase!=='picking'||locked||notice)return;const i=picked.indexOf(id);if(i>=0)picked.splice(i,1);else{if(picked.length===5){toast('Five cards already picked. Tap one to swap it.');return;}const fromHand=view.hole.includes(id);if(view.mode==='omaha'&&picked.filter(c=>fromHand?view.hole.includes(c):view.board.includes(c)).length>=(fromHand?2:3)){toast(fromHand?'Use exactly two of your own cards. Tap one to swap it.':'Use exactly three from the middle. Tap one to swap it.');return;}picked.push(id);}if(window.Android)Android.tap();renderGame();}
function openGuide(){const rows=[['Royal flush','10 J Q K A, all the same suit.'],['Straight flush','Five in a row, all the same suit.'],['Four of a kind','Four cards of the same rank.'],['Full house','Three of one rank + two of another.'],['Flush','Five of the same suit, any order.'],['Straight','Five ranks in a row, mixed suits.'],['Three of a kind','Three cards of the same rank.'],['Two pair','Two separate pairs.'],['One pair','Two cards of the same rank.'],['High card','No combination? Highest cards count.']];$('#overlay').innerHTML=`<div class="sheet-bg"><section class="sheet" role="dialog" aria-modal="true" aria-label="How to play"><div class="sheet-top"><h2>Your little cheat sheet.</h2><button class="icon" data-do="close" aria-label="Close">×</button></div><p class="smalltext muted">Compare the hand type first. If the types match, compare the card ranks.</p><p class="label">Strongest → weakest</p>${rows.map((r,i)=>`<div class="guide-row"><span class="num">${i+1}</span><div><b>${r[0]}</b><p class="sample">${["10♠ J♠ Q♠ K♠ A♠","5♥ 6♥ 7♥ 8♥ 9♥","8♠ 8♥ 8♦ 8♣ K♠","Q♠ Q♥ Q♦ 4♣ 4♥","2♦ 5♦ 8♦ J♦ A♦","5♠ 6♥ 7♦ 8♣ 9♠","7♠ 7♥ 7♦ K♣ 2♠","J♠ J♥ 4♦ 4♣ A♠","6♠ 6♥ A♦ 9♣ 3♠","A♠ J♥ 9♦ 6♣ 3♠"][i]}</p><p>${r[1]}</p></div></div>`).join('')}<p class="smalltext muted">Aces can be high (10 J Q K A) or low (A 2 3 4 5). They cannot wrap around. Matching hands are compared by rank, then side cards called kickers. Suits are equal.</p></section></div>`;}
function home(force=false){if(!force&&screen==='game'&&!confirm('Leave this match? You’ll need to start a new one.'))return;clearTimeout(revealTimer);clearTimeout(helloTimer);if(window.NetworkPlay?.active())NetworkPlay.leave();if(window.TablePractice)TablePractice.stop();if(transport)send({type:'leave'});transport=false;if(window.Android)Android.disconnect();room=null;view=null;notice='';picked=[];locked=false;screen='home';render();window.scrollTo(0,0);if(window.Android&&Android.applyUpdate)Android.applyUpdate();}
function startConnect(kind){saveProfile();role=kind;room=null;view=null;notice='';connection=kind==='host'?'Opening your table…':'Choose the other phone below.';devices=[];screen='connect';render();native(kind==='host'?'host':'devices');}
window.nativeEvent=function(e){
 if(e.type==='hosting'||e.type==='connecting'){connection=e.message;notice='';render();}
 else if(e.type==='devices'){devices=e.devices||[];notice='';render();}
 else if(e.type==='connected'){transport=true;role=e.role;connection='Connected. Introducing you both…';notice='';render();send({type:'hello',name:profile.name});clearTimeout(helloTimer);helloTimer=setTimeout(()=>{if(screen==='connect'&&transport){notice='The other app did not respond. Make sure both phones have the same High Five version, then reconnect.';render();}},12000);}
 else if(e.type==='message')onMessage(e.data);
 else if(e.type==='update'){handleContentUpdate(e);}
 else if(e.type==='error'||e.type==='disconnected'){transport=false;clearTimeout(helloTimer);notice=e.message;connection='Not connected';if(screen!=='home')render();else toast(e.message);}
};
function onMessage(m){
 if(!m||typeof m.type!=='string')return;if(m.v!==2){if(m.type==='hello'){notice='Update High Five on both phones, then reconnect.';transport=false;if(window.Android)Android.disconnect();render();}return;}
 if(m.type==='hello'&&role==='host'&&!room){clearTimeout(helloTimer);const name=typeof m.name==='string'?m.name.trim().slice(0,20)||'Friend':'Friend';room=newRoom(profile.mode,[profile.name,name],profile.game);startRound();}
 else if(m.type==='state'&&role==='guest'){clearTimeout(helloTimer);acceptSnapshot(m.state);}
 else if(m.type==='select'&&role==='host'&&room&&m.id===room.id&&m.round===room.round)acceptSelection(1,m.cards);
 else if(m.type==='answer'&&role==='host'&&room&&m.id===room.id&&m.round===room.round)acceptAnswer(1,m.answer);
 else if(m.type==='leave'){transport=false;if(window.Android)Android.disconnect();notice='The other player left the table. Go home to start another match.';render();}
}
function review(){if(!view||view.phase!=='reveal')return;const quiz=view.game!=='build';$('#overlay').innerHTML=`<div class="sheet-bg"><section class="sheet" role="dialog" aria-modal="true" aria-label="Round cards"><div class="sheet-top"><h2>The whole picture.</h2><button class="icon" data-do="close" aria-label="Close">×</button></div>${view.board.length?`<p class="label" style="margin-top:22px">Shared middle</p><div class="cards mini">${view.board.map(c=>cardHtml(c,false)).join('')}</div>`:''}${view.allHoles.map((h,i)=>`<p class="label" style="margin-top:22px">${quiz?'Hand '+(i?'B':'A'):esc(view.players[i].name)+'’s cards'}</p><div class="cards mini">${h.map(c=>cardHtml(c,false)).join('')}</div>`).join('')}<p class="smalltext muted">${!view.board.length?'Compare all five cards in each hand. Suits never break a tie.':view.mode==='omaha'?'Remember: exactly 2 private cards and 3 from the middle for each side.':'Each side may use any 5 from its own cards and the middle.'}</p></section></div>`;}
document.addEventListener('click',e=>{
 const tableCount=e.target.closest('[data-table-count]');if(tableCount){profile.tablePlayers=Number(tableCount.dataset.tableCount);saveProfile();render();return;}
 const tableBoard=e.target.closest('[data-table-board]');if(tableBoard){profile.tableBoard=Number(tableBoard.dataset.tableBoard);saveProfile();render();return;}
 const seat=e.target.closest('[data-seat]');if(seat){TablePractice.select(Number(seat.dataset.seat));return;}
 const card=e.target.closest('[data-card]');if(card){selectCard(Number(card.dataset.card));return;}
 const game=e.target.closest('[data-game]');if(game){saveProfile();profile.game=game.dataset.game;saveProfile();render();return;}
 const choice=e.target.closest('[data-answer]');if(choice){if(view&&view.phase==='picking'&&!locked&&!notice){answer=choice.dataset.answer;renderQuiz();}return;}
 const mode=e.target.closest('[data-mode]');if(mode){saveProfile();profile.mode=mode.dataset.mode;saveProfile();render();return;}
 const device=e.target.closest('[data-address]');if(device){native('connect',device.dataset.address);return;}
 const action=e.target.closest('[data-do]');if(!action||action.disabled)return;
 switch(action.dataset.do){
  case 'guide':openGuide();break;
  case 'pip':openPip();break;
  case 'pip-hint':pipHint();break;
  case 'pip-ranks':openGuide();break;
  case 'pip-kickers':pipKickers();break;
  case 'pip-result':pipResult();break;
  case 'updates':openUpdates();break;
  case 'check-updates':if(window.Android&&Android.checkUpdates){Android.checkUpdates();}else toast('Automatic updates are built into the Android app.');break;
  case 'reset-design':if(screen!=='home'){toast('Go home before restoring the design. Your hand stays as it is.');break;}if(window.Android&&Android.resetDesign){Android.resetDesign();}break;
  case 'install-update':if(window.Android&&Android.installUpdate)Android.installUpdate();break;
  case 'pocket':if(window.Android&&Android.openPocketAces){Android.openPocketAces();}else window.open('https://pocket-aces.nikki0radz.chatgpt.site','_blank','noopener');break;
  case 'close':$('#overlay').innerHTML='';break;
  case 'home':home();break;
  case 'table-check':TablePractice.check();break;
  case 'table-next':TablePractice.next();break;
  case 'solo':saveProfile();if(profile.game==='tablePractice'){TablePractice.start();break;}role='solo';transport=false;notice='';view=null;room=newRoom(profile.mode,[profile.name,'Practice pal'],profile.game);startRound();break;
  case 'online':NetworkPlay.open();break;
  case 'make-online':NetworkPlay.make();break;
  case 'join-online':NetworkPlay.join();break;
  case 'copy-room':NetworkPlay.copy();break;
  case 'host':startConnect('host');break;
  case 'join':startConnect('guest');break;
  case 'retryhost':transport=false;room=null;view=null;notice='';native('host');break;
  case 'refresh':native('devices');break;
  case 'pair':native('pairing');break;
  case 'clear':if(!locked){picked=[];renderGame();}break;
  case 'hint':{if(!view)return;if(view.game!=='build'){quizHint();break;}const best=P.best(view.hole,view.board,view.mode);$('#hint').innerHTML=`<div class="hint">You can make <b>${esc(best.category.toLowerCase())}</b>. ${view.mode==='omaha'?'Check pairs of your own cards against groups of three in the middle.':'Look across your cards and the whole board.'} You still choose the cards.</div>`;break;}
  case 'lock':if(window.NetworkPlay?.active()){NetworkPlay.submit();break;}if(view&&view.game!=='build'){lockAnswer();break;}if(!view||!P.legal(view.hole,view.board,picked,view.mode)||locked||notice)return;if(role==='guest'){locked=true;send({type:'select',id:view.id,round:view.round,cards:picked.slice()});renderGame();}else acceptSelection(0,picked.slice());break;
  case 'next':if(window.NetworkPlay?.active()){NetworkPlay.next();break;}if(role==='guest'||!room||room.phase!=='reveal'||notice)return;if(room.round===10)room=newRoom(room.mode,room.players.map(p=>p.name),room.game);startRound();window.scrollTo(0,0);break;
  case 'review':review();break;
 }
});
function acceptAnswer(index,value){
 if(!room||room.game==='build'||room.phase!=='picking'||![0,1].includes(index)||room.chosen[index]!==null||!['a','b','tie'].includes(value))return false;
 room.chosen[index]=value;
 if(role==='solo'&&index===0)room.chosen[1]='skip';
 if(room.chosen.every(x=>x!==null)){
  const solved=C.solve(room.deal,room.game),correct=room.chosen.map(a=>a===solved.winner);
  room.result={...solved,answers:room.chosen.slice(),correct,focus:C.focus(...solved.hands)};
  room.players.forEach((p,i)=>{if(correct[i])p.points++;});room.phase='reveal';
 }publish();return true;
}
function lockAnswer(){
 if(!view||view.phase!=='picking'||locked||notice||!['a','b','tie'].includes(answer))return;
 if(role==='guest'){locked=true;send({type:'answer',id:view.id,round:view.round,answer});renderQuiz();}
 else acceptAnswer(0,answer);
}
function quizScore(){const v=view,p=v.players[v.me],q=v.players[1-v.me];return `<div class="scorebar"><span>${esc(p.name)} <strong>${p.points}</strong>${role==='solo'?' correct':''}</span><span class="roundpill">ROUND ${v.round} / 10</span>${role==='solo'?'<span>No timer ♡</span>':`<span><strong>${q.points}</strong> ${esc(q.name)}</span>`}</div>`;}
function quizHint(){const text=view.game==='holdemQuiz'?'Build the strongest five for each side. The shared cards belong to both hands. Sometimes the board itself is the best hand, and both sides tie.':view.game==='omahaQuiz'?'Exactly two private cards and three shared cards, for each side. One heart in a player’s hand cannot make an Omaha flush, even if the board has four hearts.':view.game==='kickers'?'Compare the matching groups first. If they tie, compare the highest remaining card, then the next. For a flush, compare all five cards in order. Suits never break a tie.':'Check the hand-ranking ladder with the ? button. A stronger hand type beats a weaker one. Only compare card ranks if the hand types match.';$('#hint').innerHTML=`<div class="hint">${text}</div>`;}
function renderQuiz(){
 const v=view;if(v.phase==='reveal'){renderQuizResult();return;}
 const board=v.board.length>0,rule=v.game==='omahaQuiz'?'Use 2 private + 3 shared cards for each side.':board?'Compare each side’s best five, using the shared middle.':'Tap a hand, or choose Tie.';
 const table=board?`<section class="table quiz-board"><div class="rowlabel"><span>Shared middle</span><span class="pill">Both hands use this</span></div><div class="cards">${v.board.map(c=>cardHtml(c,false)).join('')}</div></section>`:'';
 function hand(i){const value=i?'b':'a',selected=answer===value;return `<section class="quiz-hand hand-select ${selected?'is-selected':''}" role="button" tabindex="${locked||notice?'-1':'0'}" data-answer="${value}" aria-label="Select Hand ${value.toUpperCase()}" aria-pressed="${selected}" aria-disabled="${!!(locked||notice)}"><div class="rowlabel"><span class="hand-name"><span class="hand-badge">${value.toUpperCase()}</span>Hand ${value.toUpperCase()}</span><span class="selected-label">${selected?'Selected <span>✓</span>':''}</span></div><div class="cards fan">${v.allHoles[i].map(c=>cardHtml(c,false)).join('')}</div></section>`;}
 const tie=`<div class="tie-between"><span></span><button data-answer="tie" class="tie-button ${answer==='tie'?'is-selected':''}" aria-pressed="${answer==='tie'}" ${locked||notice?'disabled':''}>Tie${answer==='tie'?' ✓':''}</button><span></span></div>`;
 $('#app').innerHTML=header(true)+quizScore()+`<div class="eyebrow">${esc(C.games[v.game].name)}</div><h1 class="game-title">${locked?'Your call is in.':'Who has the better hand?'}</h1><p class="game-sub quiz-sub">${rule}</p>${notice?`<div class="warning" role="alert">${esc(notice)}</div>`:''}${table}${hand(0)}${tie}${hand(1)}<button class="primary quiz-submit" data-do="lock" ${!answer||locked||notice?'disabled':''}><span>${locked?'Answer locked ✓':role==='solo'?'Check my answer':'Lock my answer'}</span><span class="arrow">→</span></button><button class="quiet quiz-hint-button" data-do="pip-hint">Give me a clue</button><div id="hint"></div><p class="quiz-status" aria-live="polite">${role==='solo'?'':v.locked[1-v.me]?'✓ '+esc(v.players[1-v.me].name)+' has answered.':esc(v.players[1-v.me].name)+' is thinking…'}</p>`;
}
function renderQuizResult(){
 const v=view,r=v.result,me=v.me,correct=r.correct[me],winner=r.winner==='tie'?'It’s a tie.':`Hand ${r.winner.toUpperCase()} wins.`,label=a=>a==='tie'?'Tie':a==='skip'?'—':'Hand '+a.toUpperCase();
 const categoryDiff=r.hands[0].score[0]!==r.hands[1].score[0];let decisive=[[],[]];
 if(!categoryDiff&&r.winner!=='tie'){let p=1;while(r.hands[0].score[p]===r.hands[1].score[p])p++;decisive=r.hands.map(h=>h.cards.filter(c=>P.card(c).rank===h.score[p]));}
 const resultRows=r.hands.map((h,i)=>`<section class="resultpanel"><div class="resultlabel"><b>Hand ${i?'B':'A'} · ${esc(h.category)}</b><span class="tag ${r.winner===(i?'b':'a')?'':'dim'}">${r.winner==='tie'?'Equal strength':r.winner===(i?'b':'a')?'Winner':'Runner-up'}</span></div><div class="cards quiz-best">${h.cards.map(c=>{let html=cardHtml(c,false);return decisive[i].includes(c)?html.replace('class="card ', 'class="card quiz-decider '):html;}).join('')}</div><p class="result-detail">${esc(h.detail[0].toUpperCase()+h.detail.slice(1))}${v.board.length?'. These are this side’s strongest legal five.':'.'}</p></section>`).join('');
 let done='';if(v.round===10){const p=v.players[me],other=v.players[1-me];done=`<div class="matchover quiz-rematch"><h3>${role==='solo'?p.points+' out of 10.':p.points===other.points?'A tied match!':p.points>other.points?'You win the match!':esc(other.name)+' wins the match!'}</h3><p>${role==='solo'?(p.points>=8?'Your hand-reading is coming along. Try Kicker Detective next.':'Keep going. Each explanation is another pattern to recognise.'):'One point per correct read. Fancy another ten?'}</p></div>`;}
 const own=`<div><b>${role==='solo'?'Your answer':esc(v.players[me].name)}</b>${esc(label(r.answers[me]))} · ${correct?'Correct · +1':'Not this time · +0'}</div>`;
 $('#app').innerHTML=header(true)+quizScore()+`<div class="outcome ${correct?'':'wrong'}"><div class="eyebrow">${correct?'Good read ✓':'Let’s untangle it'}</div><h2>${winner}</h2><p>${esc(r.reason)}</p></div>${notice?`<div class="warning">${esc(notice)}</div>`:''}<div class="answer-results">${own}${role==='solo'?'':`<div><b>${esc(v.players[1-me].name)}</b>${esc(label(r.answers[1-me]))} · ${r.correct[1-me]?'Correct · +1':'Not this time · +0'}</div>`}</div><div class="quiz-focus">${esc(r.focus)}</div>${resultRows}${decisive[0].length?'<p class="quiz-rule">★ The highlighted ranks decide this hand.</p>':''}${v.game==='omahaQuiz'?'<div class="quiz-note">Omaha reminder: each best hand uses exactly two private cards and three from the middle. You cannot play the board by itself.</div>':r.winner==='tie'?'<div class="quiz-note">Every relevant rank matches. Suits never break a tie.</div>':''}<button class="quiet" data-do="review">${v.board.length?'Show the board and private cards again':'Look at the original hands again'} ↗</button>${done}<button class="primary" data-do="next" ${notice||role==='guest'?'disabled':''}><span>${role==='guest'?'Waiting for the host':v.round===10?'Play another ten':'Next hand'}</span><span class="arrow">→</span></button><p class="progress-note">${role==='solo'?'Go at your own pace. You can use the cheat sheet any time.':'The host deals the next question when you’re both ready.'}</p>`;
}
window.backAction=()=>{if($('#overlay').innerHTML)$('#overlay').innerHTML='';else if(screen!=='home')home();else if(window.Android)Android.quit();};
render();

document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.hand-select')){e.preventDefault();e.target.click();}});
