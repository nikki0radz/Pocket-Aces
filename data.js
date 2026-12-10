// Each concept has two variants: a mistake is followed by a fresh example.
const q = (prompt, options, answer, explanation, cards = []) => ({prompt, options, answer, explanation, cards});
const concept = (id, ...variants) => ({id, variants});
const page = (title, text, visual, hint) => ({title, text, visual, hint});
export const suits = [{symbol:'♥',name:'Hearts',red:true},{symbol:'♦',name:'Diamonds',red:true},{symbol:'♣',name:'Clubs',red:false},{symbol:'♠',name:'Spades',red:false}];
export {courseLessons as lessons} from './course.js';
export const dictionary = [
 ['Ace','A card marked A. Usually the highest rank; it can be low in an A–2–3–4–5 straight.','A king loses to an ace when comparing those individual ranks.','A♠'],
 ['All-in','Putting all your remaining chips into the pot. It does not necessarily end the hand immediately.','A player with 500 chips pushes all 500 forward.'],
 ['Bet','Putting chips into the pot when no one has yet bet in that betting round.','A player bets 100. The others can respond.'],
 ['Big blind','A forced bet before the cards are dealt, usually twice the small blind.','At blinds of 50/100, the big blind is 100.'],
 ['Bluff','Betting or raising to try to make a stronger hand fold. A bluff does not require saying anything.','A player with a weak hand bets, hoping their opponent gives up.'],
 ['Board','Another name for the shared community cards in the middle of the table.','“The board has three hearts” describes the shared cards.'],
 ['Button','A marker showing the dealer position. It moves around the table between hands.','The button helps determine who acts when.'],
 ['Call','Matching the current bet. An all-in player with fewer chips is a special case.','If you have put in 20 and the bet is 100, calling normally adds 80.'],
 ['Check','Passing the action without betting, when there is no outstanding bet for you to match.','Both players check, so neither adds chips in that round.'],
 ['Community cards','Cards in the middle that all remaining players can use. In Hold’em, up to five are dealt.','The flop, turn and river make up the community cards.'],
 ['Deck','The pack of 52 cards used in standard poker, without jokers.','Four suits, with 13 cards in each.'],
 ['Flop','The first three community cards, dealt together.','Three cards appear in the middle: that is the flop.'],
 ['Flush','Five cards of the same suit. They do not have to be in rank order.','Five hearts make a flush. Five red cards of mixed suits do not.'],
 ['Fold','Giving up this hand. Chips already contributed stay in the pot.','A player folds and waits for the next hand.'],
 ['Full house','A five-card hand with three cards of one rank and two of another.','Three kings and two sevens make a full house.'],
 ['Hand','Can mean your cards, your best five-card combination, or one round of play.','“Nice hand” praises your cards; “next hand” means the next deal.'],
 ['Heads-up','Only two players are involved. This may describe a hand or the final two in a tournament.','Everyone else folds, leaving two players heads-up.'],
 ['Hole cards','Your private cards. In Texas Hold’em, you get two.','Only you can use your own hole cards.'],
 ['Kicker','An extra card used to break a tie between otherwise equal hands. Only the best five cards count.','Two one-pair hands may be separated by their highest non-pair card.'],
 ['Pair','Two cards of the same rank.','7♥ and 7♣ make a pair.'],
 ['Pocket aces','Two aces as your private starting cards in Hold’em.','A♥ and A♠ in your hand are pocket aces.'],
 ['Pot','The chips players have put in and are competing to win.','If two players each contribute 100, that adds 200 to the pot.'],
 ['Pre-flop','The stage before any community cards are dealt.','Players receive their two hole cards and act pre-flop.'],
 ['Raise','Increasing the current bet.','A player raises the total bet from 100 to 300.'],
 ['Rank','The number or letter value of a card, separate from its suit.','The 7♥ and 7♣ have the same rank: seven.'],
 ['River','The fifth and final community card.','After the turn, one final shared card is dealt: the river.'],
 ['Showdown','When remaining players reveal hands to decide the winner after betting ends.','If everyone but one folds, no showdown is needed.'],
 ['Small blind','The smaller forced bet posted before a hand, usually half the big blind.','At blinds of 50/100, the small blind is 50.'],
 ['Stack','The chips a player currently has in front of them.','A short stack means relatively few chips.'],
 ['Straight','Five cards in consecutive rank order. Suits can differ. Ace can be high or low, but cannot wrap around.','5–6–7–8–9 is a straight. Q–K–A–2–3 is not.'],
 ['Suit','One of four card families: hearts, diamonds, clubs and spades.','In Hold’em hand comparisons, no suit outranks another.'],
 ['Tell','A behaviour that might give a clue about someone’s hand. It is not reliable proof.','An unusual change in timing might be a tell, or might mean nothing.'],
 ['Tournament','An event where players compete with tournament chips. Players are usually eliminated when they run out; some formats allow re-entry.','The blinds typically increase as the tournament goes on.'],
 ['Turn','The fourth community card, dealt after the flop.','There were three shared cards. The turn makes four.']
].map(([term,definition,example,card])=>({term,definition,example,card}));
export const handRanks = [ ['Royal flush','A, K, Q, J, 10 of one suit'],['Straight flush','Five in sequence, all one suit'],['Four of a kind','Four cards of one rank'],['Full house','Three of one rank + two of another'],['Flush','Five cards of one suit'],['Straight','Five ranks in sequence'],['Three of a kind','Three cards of one rank'],['Two pair','Two cards of one rank + two of another'],['One pair','Two cards of one rank'],['High card','None of the combinations above'] ];
