import {extraStageSpecs} from './curriculum.js';
import {lessons} from './data.js';
const q=(id,prompt,options,answer,explanation,cards=[],alternate=null)=>({id,prompt,options,answer,explanation,cards,alternate});
export const stages=[
 {id:'cards',title:'Know your cards',subtitle:'Read cards, compare values and spot pairs.',icon:'♣',lessonIds:['deck','red','black','read','ranks','pair'],checks:[
 q('rank','A heart and a club both have a 7. What matches?',['Their value','Their suit','Nothing'],0,'They show the same number, so their values match. Their suits are different.',['7♥','7♣'],['Two cards show 9, one red and one black. What is the same?',['Their colour','Their value','Their suit'],1,['9♦','9♠']]),
 q('pair','Which two cards make a pair?',['8♥ and 8♣','8♥ and 6♥','K♣ and Q♣'],0,'A pair needs the same value, even when the suits differ.',[],['Pick the pair.',['3♠ and 5♠','J♦ and J♣','Q♥ and K♥'],1,[]]),
 q('higher','Which single card is higher?',['The 10','The 9','They are equal'],0,'The larger number has the higher value. The suit does not change it.',['10♣','9♥'],['Which of these cards has the higher value?',['The 6','They are equal','The 8'],2,['6♦','8♠']]),
 q('letters','A card says Q. What do you call it?',['King','Queen','Jack'],1,'Q stands for queen. J is jack and K is king.',['Q♠'],['Which name belongs to J?',['Jack','Queen','King'],0,['J♥']]),
 q('ace','In the high-card order you learned, which comes highest?',['Queen','King','Ace'],2,'For this high-card comparison, ace comes above king and queen.',['Q♥','K♣','A♦'],['Which is higher in this high-card comparison?',['The ace','The king','They match'],0,['K♦','A♣']])]},
 {id:'table',title:'Read the table',subtitle:'Tell private cards from shared cards and follow the deal.',icon:'▦',lessonIds:['table','streets'],checks:[
 q('private','Owen has two face-down cards beside him. Who can use those?',['Everyone','Only Owen','Only the dealer'],1,'Those are Owen’s private cards. Everyone has their own two.',[],['Your two private cards are also called what?',['The flop','The board','Hole cards'],2,[]]),
 q('flop','Three shared cards arrive together. What just happened?',['The river','The flop','The turn'],1,'The flop is the first three shared cards, dealt together.',['4♥','K♣','8♦'],['What is the first set of three cards in the middle called?',['Flop','Turn','River'],0,['2♣','9♦','J♠']]),
 q('turn','There were three shared cards. Now a fourth appears. What is it?',['The turn','The river','A private card'],0,'The turn is the fourth shared card.',['4♥','K♣','8♦','6♣'],['Which card arrives after the flop?',['The river','The turn','A hole card'],1,[]]),
 q('river','How many shared cards are visible after the river?',['Three','Four','Five'],2,'The river is the fifth and final shared card.',[],['The fifth shared card appears. What do we call it?',['Turn','Flop','River'],2,[]]),
 q('five','You have 2 private cards and 5 shared cards. How many make your final hand?',['All seven','Your best five','Only your two'],1,'You choose the best five-card combination from the seven available.',[],['Seven cards are available to you. How many do you compare at the end?',['Five','Seven','Two'],0,[]])]},
 {id:'actions',title:'Follow a whole hand',subtitle:'Understand the choices and work out who wins.',icon:'♠',lessonIds:['actions','compare'],checks:[
 q('fold','Dan folds after Owen bets. What does that mean?',['Dan gives up this hand','Dan matches the bet','Dan raises'],0,'Folding gives up this hand. If Owen is the only player left, he wins.',[],['Owen is the only player left after everyone folds. Who takes the chips?',['Nobody','Owen','The last player who folded'],1,[]]),
 q('check','Nobody has bet in this round. Owen wants to stay in without adding chips. What can he do?',['Call','Fold','Check'],2,'Checking passes the action without adding chips, when there is no bet to match.',[],['What is passing without a bet called, when nothing needs matching?',['Raise','Check','Call'],1,[]]),
 q('call','Dan bets. Owen calls. What is Owen doing?',['Giving up','Matching the current bet','Making the bet bigger'],1,'Calling matches the current bet. Raising makes it bigger.',[],['Which word means making the current bet bigger?',['Raise','Call','Fold'],0,[]]),
 q('pairwins','Hand A has a pair of twos. Hand B has no pair, just an ace as its highest card. Who wins?',['Hand A','Hand B','It is a tie'],0,'A pair beats a hand with no pair, even if that hand has an ace.',[['2♥','2♣','7♦','9♣','J♥'],['A♣','K♦','8♥','6♠','3♣']],['A pair of threes faces a king-high hand with no pair. Which wins?',['King high','The pair of threes','They tie'],1,[]]),
 q('paircompare','Both hands have one pair. Which wins?',['A pair of fives','A pair of nines','Whichever suit is red'],1,'With one pair each, compare the value of each pair. The higher pair wins.',[],['A pair of queens faces a pair of sevens. Which wins?',['The sevens','They tie','The queens'],2,[]])]}];
for(const spec of extraStageSpecs){
 const checks=spec.lessonIds.flatMap(id=>lessons.find(l=>l.id===id).concepts.map(c=>{
  const [first,second]=c.variants;return {...first,id:id+':'+c.id,alternate:[second.prompt,second.options,second.answer,second.cards]};
 }));
 // Alternate between lessons so the checkpoint mixes the stage’s topics.
 const spread=[];for(let n=0;n<3;n++)for(const id of spec.lessonIds){const check=checks.find(c=>c.id===id+':idea'+(n+1));if(check)spread.push(check);}
 stages.push({...spec,checks:spread.slice(0,5)});
}
export const worlds=[{title:'Meet the game',subtitle:'Cards, the table and your first hand',start:0,end:3},{title:'Find your hand',subtitle:'Stronger combinations, ties and positions',start:3,end:6},{title:'Read the action',subtitle:'Chip amounts, draws and chances',start:6,end:9},{title:'Follow the story',subtitle:'Tournaments, broadcasts and the bigger picture',start:9,end:12}];
export const stageForLesson=id=>stages.find(s=>s.lessonIds.includes(id));
export const stageReady=(state,stage)=>stage.lessonIds.every(id=>state.completed.includes(id));
export const currentStage=state=>stages.find(s=>!state.stagePassed?.includes(s.id))||null;
export const stageUnlocked=(state,stage)=>stages.slice(0,stages.indexOf(stage)).every(s=>state.stagePassed?.includes(s.id));
export function checkpointQuestion(state,stage){
 const check=stage.checks.find(c=>!state.checkpointMastery?.[stage.id]?.includes(c.id));if(!check)return null;
 const attempt=Number(state.attempts?.['stage:'+stage.id+':'+check.id])||0;
 if(attempt%2&&check.alternate){const [prompt,options,answer,cards]=check.alternate;return {...check,prompt,options,answer,cards};}
 return {...check};
}
export function nextTask(state){
 const stage=currentStage(state);if(!stage)return {kind:'done',title:'Your foundation trail is complete'};
 const lesson=lessons.find(l=>stage.lessonIds.includes(l.id)&&!state.completed.includes(l.id));
 return lesson?{kind:'lesson',stage,lesson,title:lesson.title}:{kind:'checkpoint',stage,title:'Stage '+(stages.indexOf(stage)+1)+' mixed quiz'};
}
