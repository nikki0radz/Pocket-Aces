export const courseVersion=3;
export const courseLessons=[
  {
    "id": "deck",
    "title": "Meet the deck",
    "subtitle": "Start at absolutely zero.",
    "icon": "▤",
    "chapter": "Read the cards",
    "pages": [
      {
        "title": "A deck is a pack of cards.",
        "text": "The whole pack is called a deck. In the poker we’re learning, it contains 52 cards. We leave the jokers out.",
        "visual": "deck",
        "hint": "Imagine opening a new pack and taking the jokers out. Those 52 cards are our deck."
      },
      {
        "title": "Four little families.",
        "text": "Those 52 cards belong to four families called suits: hearts, diamonds, clubs and spades. Each suit has 13 cards.",
        "visual": "suits",
        "hint": "A suit is a family, not a number. All the heart cards belong to the same family."
      }
    ],
    "concepts": [
      {
        "id": "count",
        "variants": [
          {
            "prompt": "How many cards are in our poker deck?",
            "options": [
              "40",
              "52",
              "54"
            ],
            "answer": 1,
            "explanation": "There are 52 cards, without jokers.",
            "cards": []
          },
          {
            "prompt": "We’ve taken out the jokers. How many cards do we use?",
            "options": [
              "52",
              "26",
              "50"
            ],
            "answer": 0,
            "explanation": "A standard poker deck has 52 cards.",
            "cards": []
          }
        ]
      },
      {
        "id": "families",
        "variants": [
          {
            "prompt": "What are the four card families called?",
            "options": [
              "Teams",
              "Suits",
              "Rounds"
            ],
            "answer": 1,
            "explanation": "The four families are called suits.",
            "cards": []
          },
          {
            "prompt": "Hearts, diamonds, clubs and spades are the four…",
            "options": [
              "Suits",
              "Numbers",
              "Players"
            ],
            "answer": 0,
            "explanation": "A suit is a family of cards.",
            "cards": []
          }
        ]
      }
    ],
    "introduces": [
      "deck",
      "suit",
      "hearts",
      "diamonds",
      "clubs",
      "spades"
    ],
    "prerequisites": []
  },
  {
    "id": "red",
    "title": "The red suits",
    "subtitle": "Hearts & diamonds. Just those two.",
    "icon": "♥",
    "chapter": "Read the cards",
    "pages": [
      {
        "title": "This is a heart.",
        "text": "The red ♥ shape means hearts. Look for its two rounded bumps and point at the bottom.",
        "visual": "hearts",
        "hint": "A heart looks like the heart you draw in a love note. The number on the card doesn’t change its suit."
      },
      {
        "title": "This is a diamond.",
        "text": "The red ♦ shape means diamonds. It has four flat sides and four points.",
        "visual": "diamonds",
        "hint": "Diamonds have flat edges. Hearts have rounded bumps. Both are red."
      }
    ],
    "concepts": [
      {
        "id": "hearts",
        "variants": [
          {
            "prompt": "Which suit is this card?",
            "options": [
              "Hearts",
              "Diamonds",
              "Spades"
            ],
            "answer": 0,
            "explanation": "The rounded red ♥ symbol means hearts.",
            "cards": [
              "7♥"
            ]
          },
          {
            "prompt": "Look at the symbol. What’s its suit?",
            "options": [
              "Clubs",
              "Hearts",
              "Diamonds"
            ],
            "answer": 1,
            "explanation": "The ♥ symbol means hearts, whatever the number.",
            "cards": [
              "3♥"
            ]
          }
        ]
      },
      {
        "id": "diamonds",
        "variants": [
          {
            "prompt": "Which suit is this card?",
            "options": [
              "Hearts",
              "Clubs",
              "Diamonds"
            ],
            "answer": 2,
            "explanation": "The pointed red ♦ symbol means diamonds.",
            "cards": [
              "9♦"
            ]
          },
          {
            "prompt": "Which family does this card belong to?",
            "options": [
              "Diamonds",
              "Hearts",
              "Spades"
            ],
            "answer": 0,
            "explanation": "Four points and straight sides: diamonds.",
            "cards": [
              "2♦"
            ]
          }
        ]
      }
    ],
    "introduces": [],
    "prerequisites": [
      "deck"
    ]
  },
  {
    "id": "black",
    "title": "The black suits",
    "subtitle": "Clubs & spades join the party.",
    "icon": "♠",
    "chapter": "Read the cards",
    "pages": [
      {
        "title": "This is a club.",
        "text": "The black ♣ shape means clubs. Think of three round leaves with a little stalk.",
        "visual": "clubs",
        "hint": "Three round blobs and a stem: that’s a club."
      },
      {
        "title": "This is a spade.",
        "text": "The black ♠ shape means spades. It looks a bit like an upside-down heart on a stalk.",
        "visual": "spades",
        "hint": "A spade has a pointed top. A club has three rounded leaves."
      }
    ],
    "concepts": [
      {
        "id": "clubs",
        "variants": [
          {
            "prompt": "What suit do you see?",
            "options": [
              "Spades",
              "Clubs",
              "Diamonds"
            ],
            "answer": 1,
            "explanation": "Three rounded leaves: clubs.",
            "cards": [
              "5♣"
            ]
          },
          {
            "prompt": "Name this card’s suit.",
            "options": [
              "Clubs",
              "Hearts",
              "Spades"
            ],
            "answer": 0,
            "explanation": "The black ♣ symbol is clubs.",
            "cards": [
              "8♣"
            ]
          }
        ]
      },
      {
        "id": "spades",
        "variants": [
          {
            "prompt": "What suit do you see?",
            "options": [
              "Spades",
              "Hearts",
              "Clubs"
            ],
            "answer": 0,
            "explanation": "A pointed top with a stalk: spades.",
            "cards": [
              "6♠"
            ]
          },
          {
            "prompt": "Which family is this?",
            "options": [
              "Diamonds",
              "Clubs",
              "Spades"
            ],
            "answer": 2,
            "explanation": "The black ♠ symbol is spades.",
            "cards": [
              "10♠"
            ]
          }
        ]
      }
    ],
    "introduces": [],
    "prerequisites": [
      "red"
    ]
  },
  {
    "id": "read",
    "title": "Read a card",
    "subtitle": "One value. One suit.",
    "icon": "7",
    "chapter": "Read the cards",
    "pages": [
      {
        "title": "Every card has two labels.",
        "text": "The number or letter is its rank (its value). The symbol is its suit. This card is the seven of hearts.",
        "visual": "7♥",
        "hint": "Say the rank first, then the suit: seven of hearts."
      },
      {
        "title": "Meet the letters.",
        "text": "J means jack, Q means queen, K means king and A means ace. A letter replaces the number on these cards.",
        "visual": "letters",
        "hint": "A is ace, not one. We’ll learn how strong it is next."
      }
    ],
    "concepts": [
      {
        "id": "name",
        "variants": [
          {
            "prompt": "What is this card called?",
            "options": [
              "Nine of hearts",
              "Six of diamonds",
              "Nine of diamonds"
            ],
            "answer": 2,
            "explanation": "9 is nine, and ♦ is diamonds.",
            "cards": [
              "9♦"
            ]
          },
          {
            "prompt": "Name this card.",
            "options": [
              "Four of clubs",
              "Four of spades",
              "Seven of clubs"
            ],
            "answer": 0,
            "explanation": "4 is four, and ♣ is clubs.",
            "cards": [
              "4♣"
            ]
          }
        ]
      },
      {
        "id": "letters",
        "variants": [
          {
            "prompt": "What does Q stand for?",
            "options": [
              "King",
              "Queen",
              "Ace"
            ],
            "answer": 1,
            "explanation": "Q stands for queen.",
            "cards": [
              "Q♥"
            ]
          },
          {
            "prompt": "Which letter means queen?",
            "options": [
              "J",
              "Q",
              "K"
            ],
            "answer": 1,
            "explanation": "Queen is Q. Jack is J and king is K.",
            "cards": []
          }
        ]
      }
    ],
    "introduces": [
      "rank",
      "jack",
      "queen",
      "king",
      "ace"
    ],
    "prerequisites": [
      "black"
    ]
  },
  {
    "id": "ranks",
    "title": "Which card is higher?",
    "subtitle": "The cards have a pecking order.",
    "icon": "A",
    "chapter": "Read the cards",
    "pages": [
      {
        "title": "Start with the numbers.",
        "text": "For individual card ranks, 2 is lowest. Then 3, 4, 5, 6, 7, 8, 9 and 10. A 9 is higher than a 4.",
        "visual": "numbers",
        "hint": "Just compare the numbers. Higher number, higher rank."
      },
      {
        "title": "Then come the letters.",
        "text": "After 10 come **jack**, **queen**, **king** and **ace**: 10, J, Q, K, A. For this comparison of single cards, ace is highest.",
        "visual": "letters",
        "hint": "Compare one card at a time: jack, queen, king, ace."
      },
      {
        "title": "Suits don’t break a tie.",
        "text": "No **suit** is stronger than another. The king of hearts and king of spades have equal **rank**.",
        "visual": "equal",
        "hint": "A red king and a black king have the same rank."
      }
    ],
    "concepts": [
      {
        "id": "number",
        "variants": [
          {
            "prompt": "Which single card has the higher rank?",
            "options": [
              "4",
              "9"
            ],
            "answer": 1,
            "explanation": "9 is higher than 4.",
            "cards": [
              "4♠",
              "9♥"
            ]
          },
          {
            "prompt": "Which single card is higher?",
            "options": [
              "8",
              "3"
            ],
            "answer": 0,
            "explanation": "8 is higher than 3.",
            "cards": [
              "8♦",
              "3♣"
            ]
          }
        ]
      },
      {
        "id": "royals",
        "variants": [
          {
            "prompt": "Which rank is higher?",
            "options": [
              "Queen",
              "King"
            ],
            "answer": 1,
            "explanation": "King comes after queen.",
            "cards": [
              "Q♠",
              "K♥"
            ]
          },
          {
            "prompt": "Which rank is higher?",
            "options": [
              "Jack",
              "Queen"
            ],
            "answer": 1,
            "explanation": "Queen comes after jack.",
            "cards": [
              "J♦",
              "Q♣"
            ]
          }
        ]
      },
      {
        "id": "suits",
        "variants": [
          {
            "prompt": "Which king has the higher rank?",
            "options": [
              "Hearts",
              "Spades",
              "They’re equal"
            ],
            "answer": 2,
            "explanation": "Suits do not make one king stronger than another.",
            "cards": [
              "K♥",
              "K♠"
            ]
          },
          {
            "prompt": "Which queen has the higher rank?",
            "options": [
              "They’re equal",
              "Clubs",
              "Diamonds"
            ],
            "answer": 0,
            "explanation": "Both queens have the same rank.",
            "cards": [
              "Q♣",
              "Q♦"
            ]
          }
        ]
      }
    ],
    "introduces": [],
    "prerequisites": [
      "read"
    ]
  },
  {
    "id": "five-card-hand",
    "title": "What is a hand?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "hand"
    ],
    "pages": [
      {
        "title": "What is a hand?",
        "text": "A **hand** can mean a group of cards we compare. For our first exercises, each person has **five cards**. We are going to learn the patterns that make one group stronger than another.",
        "visual": [
          "2♥",
          "5♣",
          "8♦",
          "J♠",
          "K♥"
        ],
        "hint": "A **hand** can mean a group of cards we compare. For our first exercises, each person has **five cards**. We are going to learn the patterns that make one group stronger than another."
      },
      {
        "title": "Use that idea",
        "text": "Here are five cards together. Count all five, rather than choosing just the prettiest card. Later exercises will show two groups side by side.",
        "visual": [
          "2♥",
          "5♣",
          "8♦",
          "J♠",
          "K♥"
        ],
        "hint": "Here are five cards together. Count all five, rather than choosing just the prettiest card. Later exercises will show two groups side by side."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "How many cards are in this practice hand?",
            "options": [
              "Two",
              "Five",
              "Seven"
            ],
            "answer": 1,
            "explanation": "Count the five cards shown.",
            "cards": [
              "2♥",
              "5♣",
              "8♦",
              "J♠",
              "K♥"
            ]
          },
          {
            "prompt": "Try this: How many cards are in this practice hand?",
            "options": [
              "Seven",
              "Five",
              "Two"
            ],
            "answer": 1,
            "explanation": "Count the five cards shown.",
            "cards": [
              "2♥",
              "5♣",
              "8♦",
              "J♠",
              "K♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Are we practising with one card or a group of five?",
            "options": [
              "One card",
              "A group of five"
            ],
            "answer": 1,
            "explanation": "A poker hand comparison uses a group of five.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Are we practising with one card or a group of five?",
            "options": [
              "A group of five",
              "One card"
            ],
            "answer": 0,
            "explanation": "A poker hand comparison uses a group of five.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "ranks"
    ],
    "chapter": "Your first five-card hand"
  },
  {
    "id": "high-card",
    "title": "Start with high card",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "high card"
    ],
    "pages": [
      {
        "title": "Start with high card",
        "text": "Our first groups have **no extra pattern**. In these starting examples, name the group after its highest card. If the highest is a king, we say **king high**. This is the **high card** category.",
        "visual": [
          "K♣",
          "Q♦",
          "9♠",
          "6♥",
          "2♣"
        ],
        "hint": "Our first groups have **no extra pattern**. In these starting examples, name the group after its highest card. If the highest is a king, we say **king high**. This is the **high card** category."
      },
      {
        "title": "Use that idea",
        "text": "In these two high-card examples, an ace-high group beats a king-high group. We will add stronger patterns one at a time; the highest single card does not always decide every comparison.",
        "visual": [
          "K♣",
          "Q♦",
          "9♠",
          "6♥",
          "2♣"
        ],
        "hint": "In these two high-card examples, an ace-high group beats a king-high group. We will add stronger patterns one at a time; the highest single card does not always decide every comparison."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What is this high-card group called?",
            "options": [
              "King high",
              "Queen high",
              "Nine high"
            ],
            "answer": 0,
            "explanation": "The king is its highest card.",
            "cards": [
              "K♣",
              "Q♦",
              "9♠",
              "6♥",
              "2♣"
            ]
          },
          {
            "prompt": "Try this: What is this high-card group called?",
            "options": [
              "Nine high",
              "Queen high",
              "King high"
            ],
            "answer": 2,
            "explanation": "The king is its highest card.",
            "cards": [
              "K♣",
              "Q♦",
              "9♠",
              "6♥",
              "2♣"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "For these high-card groups, which highest card wins?",
            "options": [
              "Ace",
              "King"
            ],
            "answer": 0,
            "explanation": "Both are high-card groups here, so ace high beats king high.",
            "cards": [
              "A♥",
              "J♣",
              "8♦",
              "5♠",
              "2♥"
            ]
          },
          {
            "prompt": "Another example to think through: For these high-card groups, which highest card wins?",
            "options": [
              "King",
              "Ace"
            ],
            "answer": 1,
            "explanation": "Both are high-card groups here, so ace high beats king high.",
            "cards": [
              "A♥",
              "J♣",
              "8♦",
              "5♠",
              "2♥"
            ]
          }
        ]
      }
    ],
    "prerequisites": [
      "five-card-hand"
    ],
    "chapter": "Your first five-card hand"
  },
  {
    "id": "hand-pair",
    "title": "One pair",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "pair",
      "one pair"
    ],
    "pages": [
      {
        "title": "One pair",
        "text": "A **pair** is two cards with the same rank: two sevens, for example. A five-card group with one matching pair belongs to the **one pair** category. The suit can differ.",
        "visual": [
          "7♥",
          "7♣",
          "K♦",
          "9♠",
          "2♥"
        ],
        "hint": "A **pair** is two cards with the same rank: two sevens, for example. A five-card group with one matching pair belongs to the **one pair** category. The suit can differ."
      },
      {
        "title": "Use that idea",
        "text": "In this comparison, a pair of twos beats an ace-high group. The matching pattern matters before the biggest single card. This is the first step up from high card.",
        "visual": [
          "7♥",
          "7♣",
          "K♦",
          "9♠",
          "2♥"
        ],
        "hint": "In this comparison, a pair of twos beats an ace-high group. The matching pattern matters before the biggest single card. This is the first step up from high card."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Which pattern do these matching sevens make?",
            "options": [
              "One pair",
              "High card"
            ],
            "answer": 0,
            "explanation": "The two sevens match in rank.",
            "cards": [
              "7♥",
              "7♣",
              "K♦",
              "9♠",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: Which pattern do these matching sevens make?",
            "options": [
              "High card",
              "One pair"
            ],
            "answer": 1,
            "explanation": "The two sevens match in rank.",
            "cards": [
              "7♥",
              "7♣",
              "K♦",
              "9♠",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "A pair of twos faces an ace-high group. Which category wins?",
            "options": [
              "One pair",
              "High card"
            ],
            "answer": 0,
            "explanation": "One pair ranks above high card.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: A pair of twos faces an ace-high group. Which category wins?",
            "options": [
              "High card",
              "One pair"
            ],
            "answer": 1,
            "explanation": "One pair ranks above high card.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "high-card"
    ],
    "chapter": "Your first five-card hand"
  },
  {
    "id": "hand-two-pair",
    "title": "Two pair",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "two pair"
    ],
    "pages": [
      {
        "title": "Two pair",
        "text": "**Two pair** means two cards of one rank and two of another, plus a fifth card. Two sevens and two kings make two pair.",
        "visual": [
          "7♥",
          "7♣",
          "K♦",
          "K♠",
          "2♥"
        ],
        "hint": "**Two pair** means two cards of one rank and two of another, plus a fifth card. Two sevens and two kings make two pair."
      },
      {
        "title": "Use that idea",
        "text": "**Two pair** beats **one pair**. First recognise the whole pattern; do not choose a single ace just because it is the highest card.",
        "visual": [
          "7♥",
          "7♣",
          "K♦",
          "K♠",
          "2♥"
        ],
        "hint": "**Two pair** beats **one pair**. First recognise the whole pattern; do not choose a single ace just because it is the highest card."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Name this pattern.",
            "options": [
              "One pair",
              "Two pair",
              "High card"
            ],
            "answer": 1,
            "explanation": "Two sevens and two kings make two pair.",
            "cards": [
              "7♥",
              "7♣",
              "K♦",
              "K♠",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: Name this pattern.",
            "options": [
              "High card",
              "Two pair",
              "One pair"
            ],
            "answer": 1,
            "explanation": "Two sevens and two kings make two pair.",
            "cards": [
              "7♥",
              "7♣",
              "K♦",
              "K♠",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which is higher: two pair or one pair?",
            "options": [
              "Two pair",
              "One pair"
            ],
            "answer": 0,
            "explanation": "Two pair is the next category above one pair.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which is higher: two pair or one pair?",
            "options": [
              "One pair",
              "Two pair"
            ],
            "answer": 1,
            "explanation": "Two pair is the next category above one pair.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-pair"
    ],
    "chapter": "Build the next patterns"
  },
  {
    "id": "hand-trips",
    "title": "Three of a kind",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "three of a kind",
      "trips"
    ],
    "pages": [
      {
        "title": "Three of a kind",
        "text": "**Three of a kind** means three cards of the same rank, plus two other cards that do not match each other. Three queens are an example. **Trips** is a short name you may hear.",
        "visual": [
          "Q♥",
          "Q♦",
          "Q♣",
          "8♠",
          "2♥"
        ],
        "hint": "**Three of a kind** means three cards of the same rank, plus two other cards that do not match each other. Three queens are an example. **Trips** is a short name you may hear."
      },
      {
        "title": "Use that idea",
        "text": "Three of a kind beats two pair. Our ladder so far is high card, one pair, two pair, three of a kind.",
        "visual": [
          "Q♥",
          "Q♦",
          "Q♣",
          "8♠",
          "2♥"
        ],
        "hint": "Three of a kind beats two pair. Our ladder so far is high card, one pair, two pair, three of a kind."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What pattern do three queens make here?",
            "options": [
              "One pair",
              "Two pair",
              "Three of a kind"
            ],
            "answer": 2,
            "explanation": "Three cards share the rank queen.",
            "cards": [
              "Q♥",
              "Q♦",
              "Q♣",
              "8♠",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: What pattern do three queens make here?",
            "options": [
              "Three of a kind",
              "Two pair",
              "One pair"
            ],
            "answer": 0,
            "explanation": "Three cards share the rank queen.",
            "cards": [
              "Q♥",
              "Q♦",
              "Q♣",
              "8♠",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which category is higher?",
            "options": [
              "Two pair",
              "Three of a kind"
            ],
            "answer": 1,
            "explanation": "Three of a kind beats two pair.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which category is higher?",
            "options": [
              "Three of a kind",
              "Two pair"
            ],
            "answer": 0,
            "explanation": "Three of a kind beats two pair.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-two-pair"
    ],
    "chapter": "Build the next patterns"
  },
  {
    "id": "hand-straight",
    "title": "Five in a row: a straight",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "straight"
    ],
    "pages": [
      {
        "title": "Five in a row: a straight",
        "text": "A **straight** is five different ranks in a row, such as 5, 6, 7, 8, 9. For these examples the suits are mixed. A straight beats three of a kind.",
        "visual": [
          "5♥",
          "6♣",
          "7♦",
          "8♠",
          "9♥"
        ],
        "hint": "A **straight** is five different ranks in a row, such as 5, 6, 7, 8, 9. For these examples the suits are mixed. A straight beats three of a kind."
      },
      {
        "title": "Use that idea",
        "text": "An ace can be high in 10, J, Q, K, A, or low in A, 2, 3, 4, 5. It cannot connect K, A, 2, 3, 4. The order must form one uninterrupted row.",
        "visual": [
          "5♥",
          "6♣",
          "7♦",
          "8♠",
          "9♥"
        ],
        "hint": "An ace can be high in 10, J, Q, K, A, or low in A, 2, 3, 4, 5. It cannot connect K, A, 2, 3, 4. The order must form one uninterrupted row."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Do these five ranks form a straight?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "5, 6, 7, 8, 9 are five consecutive ranks.",
            "cards": [
              "5♥",
              "6♣",
              "7♦",
              "8♠",
              "9♥"
            ]
          },
          {
            "prompt": "Try this: Do these five ranks form a straight?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "5, 6, 7, 8, 9 are five consecutive ranks.",
            "cards": [
              "5♥",
              "6♣",
              "7♦",
              "8♠",
              "9♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which ace sequence is a straight?",
            "options": [
              "A, 2, 3, 4, 5",
              "K, A, 2, 3, 4"
            ],
            "answer": 0,
            "explanation": "Ace may be low at the start, but cannot wrap from king to two.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which ace sequence is a straight?",
            "options": [
              "K, A, 2, 3, 4",
              "A, 2, 3, 4, 5"
            ],
            "answer": 1,
            "explanation": "Ace may be low at the start, but cannot wrap from king to two.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-trips"
    ],
    "chapter": "Build the next patterns"
  },
  {
    "id": "hand-flush",
    "title": "One card family: a flush",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "flush"
    ],
    "pages": [
      {
        "title": "One card family: a flush",
        "text": "A **flush** is five cards of the same suit. They do not need to be in a row. Five hearts are enough for this example. A flush beats a straight.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥",
          "2♥"
        ],
        "hint": "A **flush** is five cards of the same suit. They do not need to be in a row. Five hearts are enough for this example. A flush beats a straight."
      },
      {
        "title": "Use that idea",
        "text": "A♥, J♥, 8♥, 5♥, 2♥ all belong to hearts. That is a flush. Having only two hearts does not make a five-card flush.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥",
          "2♥"
        ],
        "hint": "A♥, J♥, 8♥, 5♥, 2♥ all belong to hearts. That is a flush. Having only two hearts does not make a five-card flush."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What makes this group a flush?",
            "options": [
              "All five have the same suit",
              "All five have the same rank"
            ],
            "answer": 0,
            "explanation": "Each of the five cards is a heart.",
            "cards": [
              "A♥",
              "J♥",
              "8♥",
              "5♥",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: What makes this group a flush?",
            "options": [
              "All five have the same rank",
              "All five have the same suit"
            ],
            "answer": 1,
            "explanation": "Each of the five cards is a heart.",
            "cards": [
              "A♥",
              "J♥",
              "8♥",
              "5♥",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which category is higher?",
            "options": [
              "Straight",
              "Flush"
            ],
            "answer": 1,
            "explanation": "A flush ranks above a straight.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which category is higher?",
            "options": [
              "Flush",
              "Straight"
            ],
            "answer": 0,
            "explanation": "A flush ranks above a straight.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-straight"
    ],
    "chapter": "Add stronger patterns"
  },
  {
    "id": "hand-full-house",
    "title": "Three plus two: a full house",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "full house"
    ],
    "pages": [
      {
        "title": "Three plus two: a full house",
        "text": "A **full house** combines three cards of one rank and two of another. Three queens with two eights make a full house.",
        "visual": [
          "Q♥",
          "Q♦",
          "Q♣",
          "8♠",
          "8♥"
        ],
        "hint": "A **full house** combines three cards of one rank and two of another. Three queens with two eights make a full house."
      },
      {
        "title": "Use that idea",
        "text": "A full house beats a flush. It is one complete five-card pattern: the three matching cards and the two matching cards all count.",
        "visual": [
          "Q♥",
          "Q♦",
          "Q♣",
          "8♠",
          "8♥"
        ],
        "hint": "A full house beats a flush. It is one complete five-card pattern: the three matching cards and the two matching cards all count."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What is three queens plus two eights?",
            "options": [
              "Two pair",
              "Full house",
              "Flush"
            ],
            "answer": 1,
            "explanation": "Three of one rank plus two of another makes a full house.",
            "cards": [
              "Q♥",
              "Q♦",
              "Q♣",
              "8♠",
              "8♥"
            ]
          },
          {
            "prompt": "Try this: What is three queens plus two eights?",
            "options": [
              "Flush",
              "Full house",
              "Two pair"
            ],
            "answer": 1,
            "explanation": "Three of one rank plus two of another makes a full house.",
            "cards": [
              "Q♥",
              "Q♦",
              "Q♣",
              "8♠",
              "8♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which is higher?",
            "options": [
              "Flush",
              "Full house"
            ],
            "answer": 1,
            "explanation": "A full house ranks above a flush.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which is higher?",
            "options": [
              "Full house",
              "Flush"
            ],
            "answer": 0,
            "explanation": "A full house ranks above a flush.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-flush"
    ],
    "chapter": "Add stronger patterns"
  },
  {
    "id": "hand-quads",
    "title": "Four of a kind",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "four of a kind",
      "quads"
    ],
    "pages": [
      {
        "title": "Four of a kind",
        "text": "**Four of a kind** means all four cards of one rank, plus a fifth card. Four nines are four of a kind. People also say **quads**.",
        "visual": [
          "9♥",
          "9♦",
          "9♣",
          "9♠",
          "2♥"
        ],
        "hint": "**Four of a kind** means all four cards of one rank, plus a fifth card. Four nines are four of a kind. People also say **quads**."
      },
      {
        "title": "Use that idea",
        "text": "Four of a kind beats a full house. Count the four matching ranks, even though their suits differ.",
        "visual": [
          "9♥",
          "9♦",
          "9♣",
          "9♠",
          "2♥"
        ],
        "hint": "Four of a kind beats a full house. Count the four matching ranks, even though their suits differ."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What do these four nines make?",
            "options": [
              "Full house",
              "Four of a kind",
              "Two pair"
            ],
            "answer": 1,
            "explanation": "There are four cards with the rank nine.",
            "cards": [
              "9♥",
              "9♦",
              "9♣",
              "9♠",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: What do these four nines make?",
            "options": [
              "Two pair",
              "Four of a kind",
              "Full house"
            ],
            "answer": 1,
            "explanation": "There are four cards with the rank nine.",
            "cards": [
              "9♥",
              "9♦",
              "9♣",
              "9♠",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which category wins?",
            "options": [
              "Full house",
              "Four of a kind"
            ],
            "answer": 1,
            "explanation": "Four of a kind ranks above a full house.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which category wins?",
            "options": [
              "Four of a kind",
              "Full house"
            ],
            "answer": 0,
            "explanation": "Four of a kind ranks above a full house.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-full-house"
    ],
    "chapter": "Add stronger patterns"
  },
  {
    "id": "hand-straight-flush",
    "title": "A straight and a flush together",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "straight flush"
    ],
    "pages": [
      {
        "title": "A straight and a flush together",
        "text": "A **straight flush** is five consecutive ranks that also share one suit. The same five cards meet both conditions.",
        "visual": [
          "5♥",
          "6♥",
          "7♥",
          "8♥",
          "9♥"
        ],
        "hint": "A **straight flush** is five consecutive ranks that also share one suit. The same five cards meet both conditions."
      },
      {
        "title": "Use that idea",
        "text": "5♥, 6♥, 7♥, 8♥, 9♥ form a straight flush. It beats four of a kind. Mixed suits would make this a straight instead.",
        "visual": [
          "5♥",
          "6♥",
          "7♥",
          "8♥",
          "9♥"
        ],
        "hint": "5♥, 6♥, 7♥, 8♥, 9♥ form a straight flush. It beats four of a kind. Mixed suits would make this a straight instead."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Name this five-card pattern.",
            "options": [
              "Straight",
              "Flush",
              "Straight flush"
            ],
            "answer": 2,
            "explanation": "They are in a row and all hearts.",
            "cards": [
              "5♥",
              "6♥",
              "7♥",
              "8♥",
              "9♥"
            ]
          },
          {
            "prompt": "Try this: Name this five-card pattern.",
            "options": [
              "Straight flush",
              "Flush",
              "Straight"
            ],
            "answer": 0,
            "explanation": "They are in a row and all hearts.",
            "cards": [
              "5♥",
              "6♥",
              "7♥",
              "8♥",
              "9♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which is higher?",
            "options": [
              "Straight flush",
              "Four of a kind"
            ],
            "answer": 0,
            "explanation": "A straight flush ranks above four of a kind.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which is higher?",
            "options": [
              "Four of a kind",
              "Straight flush"
            ],
            "answer": 1,
            "explanation": "A straight flush ranks above four of a kind.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-quads"
    ],
    "chapter": "Finish the ranking ladder"
  },
  {
    "id": "hand-royal",
    "title": "The royal flush",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "royal flush"
    ],
    "pages": [
      {
        "title": "The royal flush",
        "text": "A **royal flush** is the highest straight flush: 10, J, Q, K, A of the same suit. It is not a separate rule for the suits; any suit can make it.",
        "visual": [
          "10♠",
          "J♠",
          "Q♠",
          "K♠",
          "A♠"
        ],
        "hint": "A **royal flush** is the highest straight flush: 10, J, Q, K, A of the same suit. It is not a separate rule for the suits; any suit can make it."
      },
      {
        "title": "Use that idea",
        "text": "All five shown cards belong together. An ace by itself is not a royal flush. The name belongs to the complete five-card group.",
        "visual": [
          "10♠",
          "J♠",
          "Q♠",
          "K♠",
          "A♠"
        ],
        "hint": "All five shown cards belong together. An ace by itself is not a royal flush. The name belongs to the complete five-card group."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What is this complete group called?",
            "options": [
              "Royal flush",
              "One pair",
              "Full house"
            ],
            "answer": 0,
            "explanation": "10 through ace, all spades, is a royal flush.",
            "cards": [
              "10♠",
              "J♠",
              "Q♠",
              "K♠",
              "A♠"
            ]
          },
          {
            "prompt": "Try this: What is this complete group called?",
            "options": [
              "Full house",
              "One pair",
              "Royal flush"
            ],
            "answer": 2,
            "explanation": "10 through ace, all spades, is a royal flush.",
            "cards": [
              "10♠",
              "J♠",
              "Q♠",
              "K♠",
              "A♠"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can hearts make a royal flush too?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Suits have equal value; the ranks and matching suit form the pattern.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can hearts make a royal flush too?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Suits have equal value; the ranks and matching suit form the pattern.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-straight-flush"
    ],
    "chapter": "Finish the ranking ladder"
  },
  {
    "id": "rank-ladder",
    "title": "Put the hand types in order",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [],
    "pages": [
      {
        "title": "Put the hand types in order",
        "text": "Weakest to strongest: **high card**, **one pair**, **two pair**, **three of a kind**, **straight**, **flush**, **full house**, **four of a kind**, **straight flush**. A **royal flush** is the highest straight flush.",
        "visual": [
          "2♣",
          "4♣",
          "7♣",
          "9♣",
          "J♣"
        ],
        "hint": "Weakest to strongest: **high card**, **one pair**, **two pair**, **three of a kind**, **straight**, **flush**, **full house**, **four of a kind**, **straight flush**. A **royal flush** is the highest straight flush."
      },
      {
        "title": "Use that idea",
        "text": "Compare the category first. Even the lowest flush beats the highest straight. After this checkpoint, your daily games can ask you to choose or arrange whole hands.",
        "visual": [
          "2♣",
          "4♣",
          "7♣",
          "9♣",
          "J♣"
        ],
        "hint": "Compare the category first. Even the lowest flush beats the highest straight. After this checkpoint, your daily games can ask you to choose or arrange whole hands."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Which is strongest?",
            "options": [
              "Straight",
              "Flush",
              "Full house"
            ],
            "answer": 2,
            "explanation": "Full house is above flush, which is above straight.",
            "cards": []
          },
          {
            "prompt": "Try this: Which is strongest?",
            "options": [
              "Full house",
              "Flush",
              "Straight"
            ],
            "answer": 0,
            "explanation": "Full house is above flush, which is above straight.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which is weakest?",
            "options": [
              "Three of a kind",
              "One pair",
              "Two pair"
            ],
            "answer": 1,
            "explanation": "One pair is below two pair and three of a kind.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which is weakest?",
            "options": [
              "Two pair",
              "One pair",
              "Three of a kind"
            ],
            "answer": 1,
            "explanation": "One pair is below two pair and three of a kind.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "hand-royal"
    ],
    "chapter": "Finish the ranking ladder"
  },
  {
    "id": "tie-pairs",
    "title": "Compare the matching cards",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [],
    "pages": [
      {
        "title": "Compare the matching cards",
        "text": "When both groups have **one pair**, compare the rank of the pair first. A pair of nines beats a pair of fives, even if the fives have an ace beside them.",
        "visual": [
          "9♥",
          "9♣",
          "K♦",
          "7♠",
          "2♥"
        ],
        "hint": "When both groups have **one pair**, compare the rank of the pair first. A pair of nines beats a pair of fives, even if the fives have an ace beside them."
      },
      {
        "title": "Use that idea",
        "text": "For **two pair**, compare the higher pair first, then the lower pair. For a full house, compare the three matching cards first.",
        "visual": [
          "9♥",
          "9♣",
          "K♦",
          "7♠",
          "2♥"
        ],
        "hint": "For **two pair**, compare the higher pair first, then the lower pair. For a full house, compare the three matching cards first."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Which one-pair group wins?",
            "options": [
              "Pair of nines with a king",
              "Pair of fives with an ace"
            ],
            "answer": 0,
            "explanation": "Compare the pair before the other cards.",
            "cards": []
          },
          {
            "prompt": "Try this: Which one-pair group wins?",
            "options": [
              "Pair of fives with an ace",
              "Pair of nines with a king"
            ],
            "answer": 1,
            "explanation": "Compare the pair before the other cards.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which two pair wins?",
            "options": [
              "Kings and twos",
              "Queens and jacks"
            ],
            "answer": 0,
            "explanation": "The kings are the higher top pair.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which two pair wins?",
            "options": [
              "Queens and jacks",
              "Kings and twos"
            ],
            "answer": 1,
            "explanation": "The kings are the higher top pair.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "rank-ladder"
    ],
    "chapter": "When the categories match"
  },
  {
    "id": "tie-kickers",
    "title": "The spare cards can decide",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "kicker"
    ],
    "pages": [
      {
        "title": "The spare cards can decide",
        "text": "A **kicker** is a card outside the matching pattern that can break a tie. If both players have a pair of sevens, compare the highest spare card, then the next if needed.",
        "visual": [
          "7♥",
          "7♣",
          "A♦",
          "Q♠",
          "4♥"
        ],
        "hint": "A **kicker** is a card outside the matching pattern that can break a tie. If both players have a pair of sevens, compare the highest spare card, then the next if needed."
      },
      {
        "title": "Use that idea",
        "text": "Sevens with A, Q, 4 beat sevens with A, J, 9. The pair matches, the ace matches, then queen beats jack. Only the best five cards count.",
        "visual": [
          "7♥",
          "7♣",
          "A♦",
          "Q♠",
          "4♥"
        ],
        "hint": "Sevens with A, Q, 4 beat sevens with A, J, 9. The pair matches, the ace matches, then queen beats jack. Only the best five cards count."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Both have sevens. Which spare card is higher?",
            "options": [
              "Queen",
              "Jack"
            ],
            "answer": 0,
            "explanation": "Queen is higher than jack.",
            "cards": []
          },
          {
            "prompt": "Try this: Both have sevens. Which spare card is higher?",
            "options": [
              "Jack",
              "Queen"
            ],
            "answer": 1,
            "explanation": "Queen is higher than jack.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Both have sevens and an ace. What should you compare next?",
            "options": [
              "The next-highest spare card",
              "The suits"
            ],
            "answer": 0,
            "explanation": "Keep comparing the remaining ranks in order.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Both have sevens and an ace. What should you compare next?",
            "options": [
              "The suits",
              "The next-highest spare card"
            ],
            "answer": 1,
            "explanation": "Keep comparing the remaining ranks in order.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "tie-pairs"
    ],
    "chapter": "When the categories match"
  },
  {
    "id": "tie-five",
    "title": "Compare all five; sometimes it is equal",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "tie",
      "split"
    ],
    "pages": [
      {
        "title": "Compare all five; sometimes it is equal",
        "text": "For two **straights**, compare the highest rank in each. For two **flushes**, compare the highest card, then the next until a difference appears.",
        "visual": [
          "6♥",
          "7♣",
          "8♦",
          "9♠",
          "10♥"
        ],
        "hint": "For two **straights**, compare the highest rank in each. For two **flushes**, compare the highest card, then the next until a difference appears."
      },
      {
        "title": "Use that idea",
        "text": "If all five ranks and the pattern are equal, it is a **tie**. Suits do not decide. The result is shared, or **split**, between the equal winners.",
        "visual": [
          "6♥",
          "7♣",
          "8♦",
          "9♠",
          "10♥"
        ],
        "hint": "If all five ranks and the pattern are equal, it is a **tie**. Suits do not decide. The result is shared, or **split**, between the equal winners."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Which straight is higher?",
            "options": [
              "5, 6, 7, 8, 9",
              "6, 7, 8, 9, 10"
            ],
            "answer": 1,
            "explanation": "Ten is the higher top card.",
            "cards": []
          },
          {
            "prompt": "Try this: Which straight is higher?",
            "options": [
              "6, 7, 8, 9, 10",
              "5, 6, 7, 8, 9"
            ],
            "answer": 0,
            "explanation": "Ten is the higher top card.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Both flushes start A, K. Next are Q and J. Which wins?",
            "options": [
              "The queen next",
              "The jack next",
              "The red suit"
            ],
            "answer": 0,
            "explanation": "The first different rank decides.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Both flushes start A, K. Next are Q and J. Which wins?",
            "options": [
              "The red suit",
              "The jack next",
              "The queen next"
            ],
            "answer": 2,
            "explanation": "The first different rank decides.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "tie-kickers"
    ],
    "chapter": "When the categories match"
  },
  {
    "id": "private-shared",
    "title": "Your cards and everyone’s cards",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "private cards",
      "hole cards",
      "shared cards",
      "community cards",
      "board"
    ],
    "pages": [
      {
        "title": "Your cards and everyone’s cards",
        "text": "In **Texas Hold’em**, each player has two **private cards**, also called **hole cards**. Only that player can use them. Cards dealt in the middle are **shared cards**, also called **community cards** or the **board**.",
        "visual": "table",
        "hint": "In **Texas Hold’em**, each player has two **private cards**, also called **hole cards**. Only that player can use them. Cards dealt in the middle are **shared cards**, also called **community cards** or the **board**."
      },
      {
        "title": "Use that idea",
        "text": "Owen cannot use Maya’s private cards. Both can use the same cards in the middle. By the end, up to five shared cards may be visible.",
        "visual": "table",
        "hint": "Owen cannot use Maya’s private cards. Both can use the same cards in the middle. By the end, up to five shared cards may be visible."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Who can use Owen’s two private cards?",
            "options": [
              "Only Owen",
              "Everyone"
            ],
            "answer": 0,
            "explanation": "Private cards belong only to that player.",
            "cards": []
          },
          {
            "prompt": "Try this: Who can use Owen’s two private cards?",
            "options": [
              "Everyone",
              "Only Owen"
            ],
            "answer": 1,
            "explanation": "Private cards belong only to that player.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Who can use the cards in the middle?",
            "options": [
              "All players still taking part",
              "Only the nearest player"
            ],
            "answer": 0,
            "explanation": "Shared cards are available to every player still taking part.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Who can use the cards in the middle?",
            "options": [
              "Only the nearest player",
              "All players still taking part"
            ],
            "answer": 1,
            "explanation": "Shared cards are available to every player still taking part.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "tie-five"
    ],
    "chapter": "Build a Texas Hold’em hand"
  },
  {
    "id": "best-five-seven",
    "title": "Choose the best five from seven",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [],
    "pages": [
      {
        "title": "Choose the best five from seven",
        "text": "With two private cards and five shared cards, seven cards are available. Your result uses your **best five**. You may use two, one, or zero private cards.",
        "visual": "five",
        "hint": "With two private cards and five shared cards, seven cards are available. Your result uses your **best five**. You may use two, one, or zero private cards."
      },
      {
        "title": "Use that idea",
        "text": "This means you do not automatically include both private cards. Choose the strongest five-card combination. An unused sixth card cannot break an equal five-card result.",
        "visual": "five",
        "hint": "This means you do not automatically include both private cards. Choose the strongest five-card combination. An unused sixth card cannot break an equal five-card result."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "How many cards make the final comparison?",
            "options": [
              "Five",
              "Seven",
              "Two"
            ],
            "answer": 0,
            "explanation": "Compare the best five, not all seven.",
            "cards": []
          },
          {
            "prompt": "Try this: How many cards make the final comparison?",
            "options": [
              "Two",
              "Seven",
              "Five"
            ],
            "answer": 2,
            "explanation": "Compare the best five, not all seven.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Must both private cards appear in your best five?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "You may use zero, one, or two private cards.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Must both private cards appear in your best five?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "You may use zero, one, or two private cards.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "private-shared"
    ],
    "chapter": "Build a Texas Hold’em hand"
  },
  {
    "id": "board-shared-tie",
    "title": "When the shared cards are enough",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "playing the board"
    ],
    "pages": [
      {
        "title": "When the shared cards are enough",
        "text": "**Playing the board** means the five shared cards already make your best hand, and neither private card improves it.",
        "visual": [
          "A♥",
          "K♥",
          "Q♥",
          "J♥",
          "10♥"
        ],
        "hint": "**Playing the board** means the five shared cards already make your best hand, and neither private card improves it."
      },
      {
        "title": "Use that idea",
        "text": "If the board is A♥ K♥ Q♥ J♥ 10♥, everyone still involved can use that royal flush. No private card can improve it, so the result is split.",
        "visual": [
          "A♥",
          "K♥",
          "Q♥",
          "J♥",
          "10♥"
        ],
        "hint": "If the board is A♥ K♥ Q♥ J♥ 10♥, everyone still involved can use that royal flush. No private card can improve it, so the result is split."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The board is a royal flush. Can your private pair beat it?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "The board already makes the highest possible five-card group.",
            "cards": [
              "A♥",
              "K♥",
              "Q♥",
              "J♥",
              "10♥"
            ]
          },
          {
            "prompt": "Try this: The board is a royal flush. Can your private pair beat it?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "The board already makes the highest possible five-card group.",
            "cards": [
              "A♥",
              "K♥",
              "Q♥",
              "J♥",
              "10♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Nobody improves the same five-card board. What is the result?",
            "options": [
              "A split",
              "The highest unused private card wins"
            ],
            "answer": 0,
            "explanation": "Unused private cards do not break a tied best-five result.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Nobody improves the same five-card board. What is the result?",
            "options": [
              "The highest unused private card wins",
              "A split"
            ],
            "answer": 1,
            "explanation": "Unused private cards do not break a tied best-five result.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "best-five-seven"
    ],
    "chapter": "Build a Texas Hold’em hand"
  },
  {
    "id": "stack-pot",
    "title": "Two different piles",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "stack",
      "pot"
    ],
    "pages": [
      {
        "title": "Two different piles",
        "text": "A **stack** is the chips a player still has. The **pot** is the chips in the middle that players are competing to win.",
        "visual": "pot",
        "hint": "A **stack** is the chips a player still has. The **pot** is the chips in the middle that players are competing to win."
      },
      {
        "title": "Use that idea",
        "text": "If Owen has 200 chips and moves 10 into the middle, his stack becomes 190. Those 10 now belong to the pot; they are not still in his stack.",
        "visual": "pot",
        "hint": "If Owen has 200 chips and moves 10 into the middle, his stack becomes 190. Those 10 now belong to the pot; they are not still in his stack."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The chips still beside Owen are his…",
            "options": [
              "Stack",
              "Pot"
            ],
            "answer": 0,
            "explanation": "Stack means his remaining chips.",
            "cards": []
          },
          {
            "prompt": "Try this: The chips still beside Owen are his…",
            "options": [
              "Pot",
              "Stack"
            ],
            "answer": 1,
            "explanation": "Stack means his remaining chips.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Owen moves 10 from a stack of 200. What remains?",
            "options": [
              "190",
              "200",
              "210"
            ],
            "answer": 0,
            "explanation": "Those 10 moved into the pot.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Owen moves 10 from a stack of 200. What remains?",
            "options": [
              "210",
              "200",
              "190"
            ],
            "answer": 2,
            "explanation": "Those 10 moved into the pot.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "board-shared-tie"
    ],
    "chapter": "Meet the chips and choices"
  },
  {
    "id": "round-basics",
    "title": "Take turns in a betting round",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "betting round"
    ],
    "pages": [
      {
        "title": "Take turns in a betting round",
        "text": "Players do not all act at once. A **betting round** is a period when they take turns making chip decisions. One person makes a choice, then the next person responds. We will learn the choices next.",
        "visual": "pot",
        "hint": "Players do not all act at once. A **betting round** is a period when they take turns making chip decisions. One person makes a choice, then the next person responds. We will learn the choices next."
      },
      {
        "title": "Use that idea",
        "text": "One player’s turn is not the same thing as a whole round. Several players can act before any new shared card arrives. Later we will learn the names of the different rounds.",
        "visual": "pot",
        "hint": "One player’s turn is not the same thing as a whole round. Several players can act before any new shared card arrives. Later we will learn the names of the different rounds."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "During a betting round, do players act all at once?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "They make decisions in turn.",
            "cards": []
          },
          {
            "prompt": "Try this: During a betting round, do players act all at once?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "They make decisions in turn.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a new shared card arrive every time a different player acts?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Several turns can happen before new shared cards arrive.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a new shared card arrive every time a different player acts?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Several turns can happen before new shared cards arrive.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "stack-pot"
    ],
    "chapter": "Meet the chips and choices"
  },
  {
    "id": "bet-fold",
    "title": "Bet or give up",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "bet",
      "fold"
    ],
    "pages": [
      {
        "title": "Bet or give up",
        "text": "To **bet** is to put chips into the pot when nobody has yet bet in that round. To **fold** is to give up your chance to win this hand.",
        "visual": "pot",
        "hint": "To **bet** is to put chips into the pot when nobody has yet bet in that round. To **fold** is to give up your chance to win this hand."
      },
      {
        "title": "Use that idea",
        "text": "If Maya folds, she cannot win this hand even if later shared cards would have helped her. Chips she already put in the pot stay there.",
        "visual": "pot",
        "hint": "If Maya folds, she cannot win this hand even if later shared cards would have helped her. Chips she already put in the pot stay there."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Maya folds. Is she still competing for this hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Folding gives up this hand.",
            "cards": []
          },
          {
            "prompt": "Try this: Maya folds. Is she still competing for this hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Folding gives up this hand.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does folding return chips already in the pot?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Previously committed chips stay in the pot.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does folding return chips already in the pot?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Previously committed chips stay in the pot.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "round-basics"
    ],
    "chapter": "Meet the chips and choices"
  },
  {
    "id": "check-call",
    "title": "Check and call are different",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "check",
      "call"
    ],
    "pages": [
      {
        "title": "Check and call are different",
        "text": "To **check** is to pass without adding chips, when you have no current bet to match. To **call** is to match the current amount required to stay in.",
        "visual": "pot",
        "hint": "To **check** is to pass without adding chips, when you have no current bet to match. To **call** is to match the current amount required to stay in."
      },
      {
        "title": "Use that idea",
        "text": "Maya bets 10. Owen has put in zero this round, so calling costs him 10. He cannot check because there is now a bet to match.",
        "visual": "pot",
        "hint": "Maya bets 10. Owen has put in zero this round, so calling costs him 10. He cannot check because there is now a bet to match."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "There is no bet to match. Passing without adding chips is…",
            "options": [
              "Check",
              "Call"
            ],
            "answer": 0,
            "explanation": "Checking is free when no bet needs matching.",
            "cards": []
          },
          {
            "prompt": "Try this: There is no bet to match. Passing without adding chips is…",
            "options": [
              "Call",
              "Check"
            ],
            "answer": 1,
            "explanation": "Checking is free when no bet needs matching.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Maya bets 10; Owen has put in zero. What matches her bet?",
            "options": [
              "Call 10",
              "Check"
            ],
            "answer": 0,
            "explanation": "Calling adds the missing 10 chips.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Maya bets 10; Owen has put in zero. What matches her bet?",
            "options": [
              "Check",
              "Call 10"
            ],
            "answer": 1,
            "explanation": "Calling adds the missing 10 chips.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "bet-fold"
    ],
    "chapter": "Meet the chips and choices"
  },
  {
    "id": "raise-call-total",
    "title": "A raise changes the total",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "raise"
    ],
    "pages": [
      {
        "title": "A raise changes the total",
        "text": "To **raise** is to increase the amount other players must match. “Raise to 30” means your total contribution this round becomes 30, not that you always add 30 more.",
        "visual": "pot",
        "hint": "To **raise** is to increase the amount other players must match. “Raise to 30” means your total contribution this round becomes 30, not that you always add 30 more."
      },
      {
        "title": "Use that idea",
        "text": "Owen already has 10 in. Maya raises to 30. Owen needs 20 more to call, because 30 minus his 10 equals 20.",
        "visual": "pot",
        "hint": "Owen already has 10 in. Maya raises to 30. Owen needs 20 more to call, because 30 minus his 10 equals 20."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Owen has 10 in; the new total is 30. How much more to call?",
            "options": [
              "20",
              "30",
              "40"
            ],
            "answer": 0,
            "explanation": "Subtract his existing 10 from the total 30.",
            "cards": []
          },
          {
            "prompt": "Try this: Owen has 10 in; the new total is 30. How much more to call?",
            "options": [
              "40",
              "30",
              "20"
            ],
            "answer": 2,
            "explanation": "Subtract his existing 10 from the total 30.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "“Raise to 40” means what total this round?",
            "options": [
              "40",
              "40 plus every earlier contribution"
            ],
            "answer": 0,
            "explanation": "The word “to” gives the new total.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: “Raise to 40” means what total this round?",
            "options": [
              "40 plus every earlier contribution",
              "40"
            ],
            "answer": 1,
            "explanation": "The word “to” gives the new total.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "check-call"
    ],
    "chapter": "Read bets without guessing"
  },
  {
    "id": "all-in",
    "title": "Putting in the whole stack",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "all-in"
    ],
    "pages": [
      {
        "title": "Putting in the whole stack",
        "text": "**All-in** means committing every chip left in your stack. It describes the amount you committed, not the strength of your cards.",
        "visual": "pot",
        "hint": "**All-in** means committing every chip left in your stack. It describes the amount you committed, not the strength of your cards."
      },
      {
        "title": "Use that idea",
        "text": "A player who is all-in cannot add more chips later. Other players may still have choices. Winning is not guaranteed just because someone says all-in.",
        "visual": "pot",
        "hint": "A player who is all-in cannot add more chips later. Other players may still have choices. Winning is not guaranteed just because someone says all-in."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What does all-in describe?",
            "options": [
              "Committing the whole remaining stack",
              "Having the best cards"
            ],
            "answer": 0,
            "explanation": "All-in is a chip action.",
            "cards": []
          },
          {
            "prompt": "Try this: What does all-in describe?",
            "options": [
              "Having the best cards",
              "Committing the whole remaining stack"
            ],
            "answer": 1,
            "explanation": "All-in is a chip action.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can an all-in player lose this hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Their cards still have to win if compared.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can an all-in player lose this hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Their cards still have to win if compared.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "raise-call-total"
    ],
    "chapter": "Read bets without guessing"
  },
  {
    "id": "win-two-ways",
    "title": "Best cards or last player left",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [],
    "pages": [
      {
        "title": "Best cards or last player left",
        "text": "A hand can end when everyone except one player **folds**. That last player wins without needing to prove their cards were stronger.",
        "visual": "pot",
        "hint": "A hand can end when everyone except one player **folds**. That last player wins without needing to prove their cards were stronger."
      },
      {
        "title": "Use that idea",
        "text": "If more than one player remains until the final comparison, their best five-card hands decide. Winning after folds does not prove someone held the best cards.",
        "visual": "pot",
        "hint": "If more than one player remains until the final comparison, their best five-card hands decide. Winning after folds does not prove someone held the best cards."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Everyone else folds. Who wins?",
            "options": [
              "The player still taking part",
              "The best folded cards"
            ],
            "answer": 0,
            "explanation": "The last player left wins the contested pot.",
            "cards": []
          },
          {
            "prompt": "Try this: Everyone else folds. Who wins?",
            "options": [
              "The best folded cards",
              "The player still taking part"
            ],
            "answer": 1,
            "explanation": "The last player left wins the contested pot.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does winning after everyone folds prove the winner had the best cards?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "The cards were not compared.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does winning after everyone folds prove the winner had the best cards?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "The cards were not compared.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "all-in"
    ],
    "chapter": "Read bets without guessing"
  },
  {
    "id": "dealer-button",
    "title": "The moving button",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "button",
      "dealer button"
    ],
    "pages": [
      {
        "title": "The moving button",
        "text": "The **dealer button**, often marked D, identifies one player’s position. It moves clockwise after each hand so the starting duties move around the table.",
        "visual": "table",
        "hint": "The **dealer button**, often marked D, identifies one player’s position. It moves clockwise after each hand so the starting duties move around the table."
      },
      {
        "title": "Use that idea",
        "text": "The person with the button is not necessarily physically dealing. A casino dealer may deal every hand while the button still moves between players.",
        "visual": "table",
        "hint": "The person with the button is not necessarily physically dealing. A casino dealer may deal every hand while the button still moves between players."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A D marker usually identifies…",
            "options": [
              "The dealer button position",
              "The strongest hand"
            ],
            "answer": 0,
            "explanation": "It marks a position, not card strength.",
            "cards": []
          },
          {
            "prompt": "Try this: A D marker usually identifies…",
            "options": [
              "The strongest hand",
              "The dealer button position"
            ],
            "answer": 1,
            "explanation": "It marks a position, not card strength.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Must the player with the button physically deal every card?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A separate dealer can deal the cards.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Must the player with the button physically deal every card?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A separate dealer can deal the cards.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "win-two-ways"
    ],
    "chapter": "Start a hand properly"
  },
  {
    "id": "small-big-blind",
    "title": "SB and BB start the pot",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "small blind",
      "big blind",
      "SB",
      "BB"
    ],
    "pages": [
      {
        "title": "SB and BB start the pot",
        "text": "The **small blind (SB)** and **big blind (BB)** are required bets put in before private cards are seen. They ensure chips are available to compete for, rather than everyone waiting for free.",
        "visual": "table",
        "hint": "The **small blind (SB)** and **big blind (BB)** are required bets put in before private cards are seen. They ensure chips are available to compete for, rather than everyone waiting for free."
      },
      {
        "title": "Use that idea",
        "text": "With three or more players, the seat immediately clockwise from the button posts SB; the next posts BB. SB is commonly half BB. If BB is 1,000 and SB is 500, both amounts already count toward this opening betting round.",
        "visual": "table",
        "hint": "With three or more players, the seat immediately clockwise from the button posts SB; the next posts BB. SB is commonly half BB. If BB is 1,000 and SB is 500, both amounts already count toward this opening betting round."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Why are blind bets put in?",
            "options": [
              "To start chips in the pot",
              "To reveal private cards"
            ],
            "answer": 0,
            "explanation": "They create chips to compete for before cards are seen.",
            "cards": []
          },
          {
            "prompt": "Try this: Why are blind bets put in?",
            "options": [
              "To reveal private cards",
              "To start chips in the pot"
            ],
            "answer": 1,
            "explanation": "They create chips to compete for before cards are seen.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "SB put in 500; matching a total of 1,000 needs how much more?",
            "options": [
              "500",
              "1,000"
            ],
            "answer": 0,
            "explanation": "The existing 500 counts toward the 1,000 total.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: SB put in 500; matching a total of 1,000 needs how much more?",
            "options": [
              "1,000",
              "500"
            ],
            "answer": 1,
            "explanation": "The existing 500 counts toward the 1,000 total.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "dealer-button"
    ],
    "chapter": "Start a hand properly"
  },
  {
    "id": "pre-flop",
    "title": "Pre-flop is a real betting round",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "pre-flop"
    ],
    "pages": [
      {
        "title": "Pre-flop is a real betting round",
        "text": "**Pre-flop** is the opening betting round. Players already have their two private cards; the middle has no shared cards yet. They choose whether to fold, call, or raise. The blind bets mean there is already an amount to match.",
        "visual": "hole",
        "hint": "**Pre-flop** is the opening betting round. Players already have their two private cards; the middle has no shared cards yet. They choose whether to fold, call, or raise. The blind bets mean there is already an amount to match."
      },
      {
        "title": "Use that idea",
        "text": "When a commentator says “Owen raised pre-flop”, they mean he increased the opening bet while only private cards had been dealt. This matters because players commit chips before knowing which shared cards will appear. Some hands end here, after folds.",
        "visual": "hole",
        "hint": "When a commentator says “Owen raised pre-flop”, they mean he increased the opening bet while only private cards had been dealt. This matters because players commit chips before knowing which shared cards will appear. Some hands end here, after folds."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "During pre-flop, what cards are in the middle?",
            "options": [
              "No shared cards yet",
              "All five shared cards"
            ],
            "answer": 0,
            "explanation": "This is the opening round, after private cards but before shared cards.",
            "cards": []
          },
          {
            "prompt": "Try this: During pre-flop, what cards are in the middle?",
            "options": [
              "All five shared cards",
              "No shared cards yet"
            ],
            "answer": 1,
            "explanation": "This is the opening round, after private cards but before shared cards.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Why do we name this opening round?",
            "options": [
              "To identify when a betting decision happened",
              "Because no decisions happen then"
            ],
            "answer": 0,
            "explanation": "A pre-flop raise happens with only private-card information.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Why do we name this opening round?",
            "options": [
              "Because no decisions happen then",
              "To identify when a betting decision happened"
            ],
            "answer": 1,
            "explanation": "A pre-flop raise happens with only private-card information.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "small-big-blind"
    ],
    "chapter": "Start a hand properly"
  },
  {
    "id": "flop-only",
    "title": "The flop: three arrive together",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "flop"
    ],
    "pages": [
      {
        "title": "The flop: three arrive together",
        "text": "After the opening betting round finishes, the first **three shared cards** arrive together. This is the **flop**. There is now another chance for players to bet or check.",
        "visual": "flop",
        "hint": "After the opening betting round finishes, the first **three shared cards** arrive together. This is the **flop**. There is now another chance for players to bet or check."
      },
      {
        "title": "Use that idea",
        "text": "The name **pre-flop** now makes sense: pre means before, so it names the betting round before these first three shared cards. The game begins before the flop; the flop is not the beginning of the whole hand.",
        "visual": "flop",
        "hint": "The name **pre-flop** now makes sense: pre means before, so it names the betting round before these first three shared cards. The game begins before the flop; the flop is not the beginning of the whole hand."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What is this first group of three shared cards called?",
            "options": [
              "The flop",
              "The private cards"
            ],
            "answer": 0,
            "explanation": "The first three shared cards arrive together as the flop.",
            "cards": [
              "4♥",
              "K♣",
              "8♦"
            ]
          },
          {
            "prompt": "Try this: What is this first group of three shared cards called?",
            "options": [
              "The private cards",
              "The flop"
            ],
            "answer": 1,
            "explanation": "The first three shared cards arrive together as the flop.",
            "cards": [
              "4♥",
              "K♣",
              "8♦"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does the hand begin only when the flop arrives?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Private cards and the pre-flop betting round already happened.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does the hand begin only when the flop arrives?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Private cards and the pre-flop betting round already happened.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "pre-flop"
    ],
    "chapter": "Watch the shared cards arrive"
  },
  {
    "id": "turn-only",
    "title": "The turn: one more shared card",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "turn"
    ],
    "pages": [
      {
        "title": "The turn: one more shared card",
        "text": "After betting on the flop finishes, one more shared card can arrive. The **turn** is the **fourth** shared card. It is followed by another betting round.",
        "visual": "turn",
        "hint": "After betting on the flop finishes, one more shared card can arrive. The **turn** is the **fourth** shared card. It is followed by another betting round."
      },
      {
        "title": "Use that idea",
        "text": "Three shared cards plus one new card makes four. A turn card can improve someone’s best five-card combination, so players make decisions again with new information.",
        "visual": "turn",
        "hint": "Three shared cards plus one new card makes four. A turn card can improve someone’s best five-card combination, so players make decisions again with new information."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The fourth shared card is called…",
            "options": [
              "The turn",
              "The flop"
            ],
            "answer": 0,
            "explanation": "The turn adds one card to the three-card flop.",
            "cards": [
              "4♥",
              "K♣",
              "8♦",
              "6♣"
            ]
          },
          {
            "prompt": "Try this: The fourth shared card is called…",
            "options": [
              "The flop",
              "The turn"
            ],
            "answer": 1,
            "explanation": "The turn adds one card to the three-card flop.",
            "cards": [
              "4♥",
              "K♣",
              "8♦",
              "6♣"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can players make betting decisions after the turn?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "A new betting round follows the turn.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can players make betting decisions after the turn?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "A new betting round follows the turn.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "flop-only"
    ],
    "chapter": "Watch the shared cards arrive"
  },
  {
    "id": "river-only",
    "title": "The river: the last shared card",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "river"
    ],
    "pages": [
      {
        "title": "The river: the last shared card",
        "text": "The **river** is the **fifth and final shared card**. One last betting round follows. No more shared cards will arrive after it.",
        "visual": "river",
        "hint": "The **river** is the **fifth and final shared card**. One last betting round follows. No more shared cards will arrive after it."
      },
      {
        "title": "Use that idea",
        "text": "With your two private cards and all five shared cards visible, you know the seven cards available to you. You can now work out your final best five, although opponents may still hide their private cards.",
        "visual": "river",
        "hint": "With your two private cards and all five shared cards visible, you know the seven cards available to you. You can now work out your final best five, although opponents may still hide their private cards."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "How many shared cards are on the table after the river?",
            "options": [
              "Five",
              "Four",
              "Seven"
            ],
            "answer": 0,
            "explanation": "River is the fifth shared card.",
            "cards": [
              "4♥",
              "K♣",
              "8♦",
              "6♣",
              "2♥"
            ]
          },
          {
            "prompt": "Try this: How many shared cards are on the table after the river?",
            "options": [
              "Seven",
              "Four",
              "Five"
            ],
            "answer": 2,
            "explanation": "River is the fifth shared card.",
            "cards": [
              "4♥",
              "K♣",
              "8♦",
              "6♣",
              "2♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Will a sixth shared card arrive to improve this hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "The river is the last shared card.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Will a sixth shared card arrive to improve this hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "The river is the last shared card.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "turn-only"
    ],
    "chapter": "Watch the shared cards arrive"
  },
  {
    "id": "showdown-only",
    "title": "Showdown: compare what remains",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "showdown"
    ],
    "pages": [
      {
        "title": "Showdown: compare what remains",
        "text": "If multiple players remain after the last betting round, they reach **showdown**: private cards are revealed as needed to determine the best five-card result.",
        "visual": "river",
        "hint": "If multiple players remain after the last betting round, they reach **showdown**: private cards are revealed as needed to determine the best five-card result."
      },
      {
        "title": "Use that idea",
        "text": "The board is shared, so work out each player’s best five separately. If everyone except one already folded, the hand ended without needing showdown.",
        "visual": "river",
        "hint": "The board is shared, so work out each player’s best five separately. If everyone except one already folded, the hand ended without needing showdown."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What does showdown determine?",
            "options": [
              "The best five-card result among remaining players",
              "Who has the nicest suit"
            ],
            "answer": 0,
            "explanation": "Showdown compares the remaining hands.",
            "cards": []
          },
          {
            "prompt": "Try this: What does showdown determine?",
            "options": [
              "Who has the nicest suit",
              "The best five-card result among remaining players"
            ],
            "answer": 1,
            "explanation": "Showdown compares the remaining hands.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Everyone except Owen folded. Must there still be showdown?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Owen already won by being the last player left.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Everyone except Owen folded. Must there still be showdown?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Owen already won by being the last player left.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "river-only"
    ],
    "chapter": "Finish a hand and follow turns"
  },
  {
    "id": "acting-order",
    "title": "Who acts first?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "position"
    ],
    "pages": [
      {
        "title": "Who acts first?",
        "text": "**Position** describes where you act in the order. With three or more players, pre-flop action starts clockwise after BB. After the flop, action starts with the first player still involved clockwise after the button.",
        "visual": "table",
        "hint": "**Position** describes where you act in the order. With three or more players, pre-flop action starts clockwise after BB. After the flop, action starts with the first player still involved clockwise after the button."
      },
      {
        "title": "Use that idea",
        "text": "This change matters. The big blind does not automatically act first on every round. A player later in the order gets to see earlier choices before making their own.",
        "visual": "table",
        "hint": "This change matters. The big blind does not automatically act first on every round. A player later in the order gets to see earlier choices before making their own."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "With three or more players, pre-flop starts clockwise after…",
            "options": [
              "The big blind",
              "The button"
            ],
            "answer": 0,
            "explanation": "Opening action starts after BB.",
            "cards": []
          },
          {
            "prompt": "Try this: With three or more players, pre-flop starts clockwise after…",
            "options": [
              "The button",
              "The big blind"
            ],
            "answer": 1,
            "explanation": "Opening action starts after BB.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "After the flop, the first remaining player clockwise after which marker acts first?",
            "options": [
              "The button",
              "The last winner"
            ],
            "answer": 0,
            "explanation": "The button sets the later-round acting order.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: After the flop, the first remaining player clockwise after which marker acts first?",
            "options": [
              "The last winner",
              "The button"
            ],
            "answer": 1,
            "explanation": "The button sets the later-round acting order.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "showdown-only"
    ],
    "chapter": "Finish a hand and follow turns"
  },
  {
    "id": "heads-up-only",
    "title": "Only two players: heads-up",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "heads-up"
    ],
    "pages": [
      {
        "title": "Only two players: heads-up",
        "text": "**Heads-up** means only two players are competing. In a two-player deal, the button also posts the small blind. The other player posts the big blind.",
        "visual": "table",
        "hint": "**Heads-up** means only two players are competing. In a two-player deal, the button also posts the small blind. The other player posts the big blind."
      },
      {
        "title": "Use that idea",
        "text": "The button/SB acts first pre-flop, but last on flop, turn and river. This is a special two-player order, rather than the three-or-more-player example.",
        "visual": "table",
        "hint": "The button/SB acts first pre-flop, but last on flop, turn and river. This is a special two-player order, rather than the three-or-more-player example."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "In a two-player deal, the button posts which blind?",
            "options": [
              "Small blind",
              "Big blind"
            ],
            "answer": 0,
            "explanation": "Button and small blind are the same player heads-up.",
            "cards": []
          },
          {
            "prompt": "Try this: In a two-player deal, the button posts which blind?",
            "options": [
              "Big blind",
              "Small blind"
            ],
            "answer": 1,
            "explanation": "Button and small blind are the same player heads-up.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Heads-up, who acts first pre-flop?",
            "options": [
              "Button / small blind",
              "Big blind"
            ],
            "answer": 0,
            "explanation": "Button/SB goes first before the flop.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Heads-up, who acts first pre-flop?",
            "options": [
              "Big blind",
              "Button / small blind"
            ],
            "answer": 1,
            "explanation": "Button/SB goes first before the flop.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "acting-order"
    ],
    "chapter": "Finish a hand and follow turns"
  },
  {
    "id": "starting-shapes",
    "title": "Suited and connected starting cards",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "starting hand",
      "suited",
      "offsuit",
      "connectors"
    ],
    "pages": [
      {
        "title": "Suited and connected starting cards",
        "text": "Your two private cards are your **starting hand**. Two private cards are **suited** if they share a suit; **offsuit** if they do not. Two neighbouring ranks, such as 8 and 9, are **connectors**.",
        "visual": [
          "8♥",
          "9♥"
        ],
        "hint": "Your two private cards are your **starting hand**. Two private cards are **suited** if they share a suit; **offsuit** if they do not. Two neighbouring ranks, such as 8 and 9, are **connectors**."
      },
      {
        "title": "Use that idea",
        "text": "Two suited private cards are not already a flush: a flush needs five cards. Connected cards are not already a straight. They describe possible ways a hand might improve.",
        "visual": [
          "8♥",
          "9♥"
        ],
        "hint": "Two suited private cards are not already a flush: a flush needs five cards. Connected cards are not already a straight. They describe possible ways a hand might improve."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "8♥ and 9♥ are…",
            "options": [
              "Suited connectors",
              "Already a flush"
            ],
            "answer": 0,
            "explanation": "They share a suit and neighbouring ranks, but only two cards are shown.",
            "cards": [
              "8♥",
              "9♥"
            ]
          },
          {
            "prompt": "Try this: 8♥ and 9♥ are…",
            "options": [
              "Already a flush",
              "Suited connectors"
            ],
            "answer": 1,
            "explanation": "They share a suit and neighbouring ranks, but only two cards are shown.",
            "cards": [
              "8♥",
              "9♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a suited starting hand already have five cards of one suit?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "You have only two private cards at the start.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a suited starting hand already have five cards of one suit?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "You have only two private cards at the start.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "heads-up-only"
    ],
    "chapter": "Understand a starting choice"
  },
  {
    "id": "starting-selection",
    "title": "Strong starts still have to play",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [],
    "pages": [
      {
        "title": "Strong starts still have to play",
        "text": "Your two private cards are your **starting hand**. A high pair starts strongly; connected or suited cards can have useful possibilities. Starting strength is not a promise of the final winner.",
        "visual": [
          "A♠",
          "A♦"
        ],
        "hint": "Your two private cards are your **starting hand**. A high pair starts strongly; connected or suited cards can have useful possibilities. Starting strength is not a promise of the final winner."
      },
      {
        "title": "Use that idea",
        "text": "A pair of aces can lose after shared cards arrive. Choosing to continue also depends on the price, position and other players’ actions. For now, practise recognising the starting cards rather than memorising a universal “always play” rule.",
        "visual": [
          "A♠",
          "A♦"
        ],
        "hint": "A pair of aces can lose after shared cards arrive. Choosing to continue also depends on the price, position and other players’ actions. For now, practise recognising the starting cards rather than memorising a universal “always play” rule."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Does a starting pair of aces guarantee winning?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Shared cards and decisions can change the result.",
            "cards": [
              "A♠",
              "A♦"
            ]
          },
          {
            "prompt": "Try this: Does a starting pair of aces guarantee winning?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Shared cards and decisions can change the result.",
            "cards": [
              "A♠",
              "A♦"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Is starting-card strength the only information in a decision?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Price, position and earlier actions also matter.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Is starting-card strength the only information in a decision?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Price, position and earlier actions also matter.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "starting-shapes"
    ],
    "chapter": "Understand a starting choice"
  },
  {
    "id": "position-information",
    "title": "Later action gives more information",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "early position",
      "late position"
    ],
    "pages": [
      {
        "title": "Later action gives more information",
        "text": "In **early position**, more players still have decisions after you. In **late position**, you have already seen more of their choices. That information can affect which starting cards you continue with.",
        "visual": "table",
        "hint": "In **early position**, more players still have decisions after you. In **late position**, you have already seen more of their choices. That information can affect which starting cards you continue with."
      },
      {
        "title": "Use that idea",
        "text": "If three players already bet or raised, your decision is different from a situation where all three folded. You cannot choose well from your private cards alone.",
        "visual": "table",
        "hint": "If three players already bet or raised, your decision is different from a situation where all three folded. You cannot choose well from your private cards alone."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Who sees more earlier actions before choosing?",
            "options": [
              "A later-acting player",
              "The first player to act"
            ],
            "answer": 0,
            "explanation": "Later position gives information from earlier choices.",
            "cards": []
          },
          {
            "prompt": "Try this: Who sees more earlier actions before choosing?",
            "options": [
              "The first player to act",
              "A later-acting player"
            ],
            "answer": 1,
            "explanation": "Later position gives information from earlier choices.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Should earlier bets matter when choosing whether to continue?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Those actions change the situation and the price.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Should earlier bets matter when choosing whether to continue?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Those actions change the situation and the price.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "starting-selection"
    ],
    "chapter": "Understand a starting choice"
  },
  {
    "id": "ranges-only",
    "title": "A range is a set of possibilities",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "range"
    ],
    "pages": [
      {
        "title": "A range is a set of possibilities",
        "text": "When private cards are hidden, a **range** is a set of hands a player might have. It is not one exact hand you somehow know.",
        "visual": "hole",
        "hint": "When private cards are hidden, a **range** is a set of hands a player might have. It is not one exact hand you somehow know."
      },
      {
        "title": "Use that idea",
        "text": "A raise may make some starting hands more plausible, but it does not reveal the cards. Good explanations separate what was observed from what is only possible.",
        "visual": "hole",
        "hint": "A raise may make some starting hands more plausible, but it does not reveal the cards. Good explanations separate what was observed from what is only possible."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A range describes…",
            "options": [
              "Several possible private hands",
              "One certainly known hidden hand"
            ],
            "answer": 0,
            "explanation": "A range is a collection of possibilities.",
            "cards": []
          },
          {
            "prompt": "Try this: A range describes…",
            "options": [
              "One certainly known hidden hand",
              "Several possible private hands"
            ],
            "answer": 1,
            "explanation": "A range is a collection of possibilities.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a raise prove someone has aces?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "An action does not reveal one exact holding.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a raise prove someone has aces?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "An action does not reveal one exact holding.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "position-information"
    ],
    "chapter": "Understand a starting choice"
  },
  {
    "id": "value-only",
    "title": "Betting for value",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "value bet"
    ],
    "pages": [
      {
        "title": "Betting for value",
        "text": "A **value bet** aims to get called by worse hands. You want the other player to put in chips when your hand is ahead of the hands that call.",
        "visual": "pot",
        "hint": "A **value bet** aims to get called by worse hands. You want the other player to put in chips when your hand is ahead of the hands that call."
      },
      {
        "title": "Use that idea",
        "text": "Having a strong hand does not mean every bet gets called. A value bet has a purpose; it is not a guarantee the opponent will cooperate.",
        "visual": "pot",
        "hint": "Having a strong hand does not mean every bet gets called. A value bet has a purpose; it is not a guarantee the opponent will cooperate."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A value bet hopes to be called by…",
            "options": [
              "Worse hands",
              "Only better hands"
            ],
            "answer": 0,
            "explanation": "The purpose is to gain chips from weaker hands that call.",
            "cards": []
          },
          {
            "prompt": "Try this: A value bet hopes to be called by…",
            "options": [
              "Only better hands",
              "Worse hands"
            ],
            "answer": 1,
            "explanation": "The purpose is to gain chips from weaker hands that call.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a value bet guarantee someone will call?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "The opponent still chooses.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a value bet guarantee someone will call?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "The opponent still chooses.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "ranges-only"
    ],
    "chapter": "Why bet?"
  },
  {
    "id": "bluff-only",
    "title": "A bluff asks better hands to fold",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "bluff"
    ],
    "pages": [
      {
        "title": "A bluff asks better hands to fold",
        "text": "A **bluff** aims to make a better hand fold. It uses the other way to win: being the last player left. A large bet alone does not prove a bluff or prove a strong hand.",
        "visual": "pot",
        "hint": "A **bluff** aims to make a better hand fold. It uses the other way to win: being the last player left. A large bet alone does not prove a bluff or prove a strong hand."
      },
      {
        "title": "Use that idea",
        "text": "If an opponent never folds in a particular situation, that makes a pure bluff harder to justify. Always distinguish the purpose of an action from whether it succeeds.",
        "visual": "pot",
        "hint": "If an opponent never folds in a particular situation, that makes a pure bluff harder to justify. Always distinguish the purpose of an action from whether it succeeds."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A bluff wants a better hand to…",
            "options": [
              "Fold",
              "Call"
            ],
            "answer": 0,
            "explanation": "The aim is to win without winning the card comparison.",
            "cards": []
          },
          {
            "prompt": "Try this: A bluff wants a better hand to…",
            "options": [
              "Call",
              "Fold"
            ],
            "answer": 1,
            "explanation": "The aim is to win without winning the card comparison.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a very big bet tell you the private cards for certain?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Bet size alone cannot reveal exact cards.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a very big bet tell you the private cards for certain?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Bet size alone cannot reveal exact cards.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "value-only"
    ],
    "chapter": "Why bet?"
  },
  {
    "id": "made-and-draw",
    "title": "Made hands and draws",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "made hand",
      "draw"
    ],
    "pages": [
      {
        "title": "Made hands and draws",
        "text": "A **made hand** is a pattern you already have. A **draw** is a useful pattern you still need a later card to complete. Four hearts are a flush draw, not a completed five-card flush.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥"
        ],
        "hint": "A **made hand** is a pattern you already have. A **draw** is a useful pattern you still need a later card to complete. Four hearts are a flush draw, not a completed five-card flush."
      },
      {
        "title": "Use that idea",
        "text": "After the river there are no later shared cards. Four hearts then cannot turn into a flush in that hand. Time remaining matters.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥"
        ],
        "hint": "After the river there are no later shared cards. Four hearts then cannot turn into a flush in that hand. Time remaining matters."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Four hearts, with another shared card still to come, are…",
            "options": [
              "A flush draw",
              "A completed flush"
            ],
            "answer": 0,
            "explanation": "A flush needs five cards.",
            "cards": [
              "A♥",
              "J♥",
              "8♥",
              "5♥"
            ]
          },
          {
            "prompt": "Try this: Four hearts, with another shared card still to come, are…",
            "options": [
              "A completed flush",
              "A flush draw"
            ],
            "answer": 1,
            "explanation": "A flush needs five cards.",
            "cards": [
              "A♥",
              "J♥",
              "8♥",
              "5♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "After the river, can a future shared card complete your draw?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "There are no more shared cards after the river.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: After the river, can a future shared card complete your draw?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "There are no more shared cards after the river.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "bluff-only"
    ],
    "chapter": "Hands that still need help"
  },
  {
    "id": "outs-only",
    "title": "Outs are possible helping cards",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "out",
      "outs"
    ],
    "pages": [
      {
        "title": "Outs are possible helping cards",
        "text": "An **out** is an unseen card you count as helping make the result you need. With four hearts known and no other heart exposed, nine hearts remain among unseen cards: 13 minus 4.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥"
        ],
        "hint": "An **out** is an unseen card you count as helping make the result you need. With four hearts known and no other heart exposed, nine hearts remain among unseen cards: 13 minus 4."
      },
      {
        "title": "Use that idea",
        "text": "Not every card that completes a pattern necessarily wins. An opponent could improve too. Count helpful cards carefully rather than treating the count as certain victory.",
        "visual": [
          "A♥",
          "J♥",
          "8♥",
          "5♥"
        ],
        "hint": "Not every card that completes a pattern necessarily wins. An opponent could improve too. Count helpful cards carefully rather than treating the count as certain victory."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Four hearts are known. How many other hearts are unseen?",
            "options": [
              "9",
              "13",
              "4"
            ],
            "answer": 0,
            "explanation": "Thirteen hearts in the deck minus four known leaves nine.",
            "cards": []
          },
          {
            "prompt": "Try this: Four hearts are known. How many other hearts are unseen?",
            "options": [
              "4",
              "13",
              "9"
            ],
            "answer": 2,
            "explanation": "Thirteen hearts in the deck minus four known leaves nine.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does completing a draw always guarantee winning?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Another player may still have a stronger result.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does completing a draw always guarantee winning?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Another player may still have a stronger result.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "made-and-draw"
    ],
    "chapter": "Hands that still need help"
  },
  {
    "id": "straight-draws",
    "title": "Two ends or one inside gap",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "open-ended draw",
      "inside draw"
    ],
    "pages": [
      {
        "title": "Two ends or one inside gap",
        "text": "An **open-ended draw**, such as 5, 6, 7, 8, can become a straight with a 4 or 9. An **inside draw**, such as 5, 6, 8, 9, needs a 7.",
        "visual": [
          "5♥",
          "6♣",
          "7♦",
          "8♠"
        ],
        "hint": "An **open-ended draw**, such as 5, 6, 7, 8, can become a straight with a 4 or 9. An **inside draw**, such as 5, 6, 8, 9, needs a 7."
      },
      {
        "title": "Use that idea",
        "text": "With no relevant cards exposed elsewhere, two useful ranks can mean eight cards; one useful rank means four. These are possible straight-completing cards, not guaranteed winning cards.",
        "visual": [
          "5♥",
          "6♣",
          "7♦",
          "8♠"
        ],
        "hint": "With no relevant cards exposed elsewhere, two useful ranks can mean eight cards; one useful rank means four. These are possible straight-completing cards, not guaranteed winning cards."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "5, 6, 7, 8 can finish a straight with…",
            "options": [
              "A 4 or a 9",
              "Only a 7"
            ],
            "answer": 0,
            "explanation": "Either outside end can complete the run.",
            "cards": [
              "5♥",
              "6♣",
              "7♦",
              "8♠"
            ]
          },
          {
            "prompt": "Try this: 5, 6, 7, 8 can finish a straight with…",
            "options": [
              "Only a 7",
              "A 4 or a 9"
            ],
            "answer": 1,
            "explanation": "Either outside end can complete the run.",
            "cards": [
              "5♥",
              "6♣",
              "7♦",
              "8♠"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "5, 6, 8, 9 needs which rank for a straight?",
            "options": [
              "7",
              "4"
            ],
            "answer": 0,
            "explanation": "Seven fills the inside gap.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: 5, 6, 8, 9 needs which rank for a straight?",
            "options": [
              "4",
              "7"
            ],
            "answer": 1,
            "explanation": "Seven fills the inside gap.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "outs-only"
    ],
    "chapter": "Hands that still need help"
  },
  {
    "id": "rough-chance-new",
    "title": "A rough chance: two and four",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "rule of two",
      "rule of four"
    ],
    "pages": [
      {
        "title": "A rough chance: two and four",
        "text": "For a rough percentage, multiply your outs by **two** when one shared card remains. Multiply by **four** when considering both remaining cards after the flop. These are estimates, not exact probabilities.",
        "visual": "pot",
        "hint": "For a rough percentage, multiply your outs by **two** when one shared card remains. Multiply by **four** when considering both remaining cards after the flop. These are estimates, not exact probabilities."
      },
      {
        "title": "Use that idea",
        "text": "Nine outs give roughly 18% for one card or 36% for two. The two-card estimate assumes you get to see both cards; another bet may make that cost more.",
        "visual": "pot",
        "hint": "Nine outs give roughly 18% for one card or 36% for two. The two-card estimate assumes you get to see both cards; another bet may make that cost more."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Roughly, nine outs with one card to come is…",
            "options": [
              "18%",
              "36%"
            ],
            "answer": 0,
            "explanation": "Nine times two is eighteen.",
            "cards": []
          },
          {
            "prompt": "Try this: Roughly, nine outs with one card to come is…",
            "options": [
              "36%",
              "18%"
            ],
            "answer": 1,
            "explanation": "Nine times two is eighteen.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does the two-card estimate guarantee both cards are free to see?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Further betting may require another call.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does the two-card estimate guarantee both cards are free to see?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Further betting may require another call.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "straight-draws"
    ],
    "chapter": "Hands that still need help"
  },
  {
    "id": "equity-only",
    "title": "Equity means a share of possible results",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "equity"
    ],
    "pages": [
      {
        "title": "Equity means a share of possible results",
        "text": "**Equity** describes your share of possible outcomes against particular opposing cards or ranges. Roughly 25% equity means about a quarter of the pot on average across those possible runouts, including ties.",
        "visual": "pot",
        "hint": "**Equity** describes your share of possible outcomes against particular opposing cards or ranges. Roughly 25% equity means about a quarter of the pot on average across those possible runouts, including ties."
      },
      {
        "title": "Use that idea",
        "text": "Equity is not the same as the chance of completing one named draw. It depends on which results actually win or tie against the opponent. A displayed percentage is not a guaranteed result.",
        "visual": "pot",
        "hint": "Equity is not the same as the chance of completing one named draw. It depends on which results actually win or tie against the opponent. A displayed percentage is not a guaranteed result."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Does 75% equity guarantee winning this hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A likely outcome can still fail in one hand.",
            "cards": []
          },
          {
            "prompt": "Try this: Does 75% equity guarantee winning this hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A likely outcome can still fail in one hand.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can the chance of making a flush differ from the chance of winning?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "You may win another way, or make a flush and still lose.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can the chance of making a flush differ from the chance of winning?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "You may win another way, or make a flush and still lose.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "rough-chance-new"
    ],
    "chapter": "Chance and the price of calling"
  },
  {
    "id": "pot-odds-new",
    "title": "What price is the call?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "pot odds"
    ],
    "pages": [
      {
        "title": "What price is the call?",
        "text": "**Pot odds** compare the cost of your call with the pot after calling. If 100 was in the pot, an opponent bets 50 and you call 50, the final pot is 200. Your price is 50 out of 200: **25%**.",
        "visual": "pot",
        "hint": "**Pot odds** compare the cost of your call with the pot after calling. If 100 was in the pot, an opponent bets 50 and you call 50, the final pot is 200. Your price is 50 out of 200: **25%**."
      },
      {
        "title": "Use that idea",
        "text": "For a simple final call with no further betting and ignoring fees, compare this price with your chance of winning. The pot after your call is the denominator, not the amount before it.",
        "visual": "pot",
        "hint": "For a simple final call with no further betting and ignoring fees, compare this price with your chance of winning. The pot after your call is the denominator, not the amount before it."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "100 in the pot, opponent adds 50, you add 50. Final pot?",
            "options": [
              "200",
              "150",
              "250"
            ],
            "answer": 0,
            "explanation": "100 plus 50 plus 50 equals 200.",
            "cards": []
          },
          {
            "prompt": "Try this: 100 in the pot, opponent adds 50, you add 50. Final pot?",
            "options": [
              "250",
              "150",
              "200"
            ],
            "answer": 2,
            "explanation": "100 plus 50 plus 50 equals 200.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "A call costs 50 into a final pot of 200. What percentage?",
            "options": [
              "25%",
              "50%"
            ],
            "answer": 0,
            "explanation": "Fifty divided by two hundred is one quarter.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: A call costs 50 into a final pot of 200. What percentage?",
            "options": [
              "50%",
              "25%"
            ],
            "answer": 1,
            "explanation": "Fifty divided by two hundred is one quarter.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "equity-only"
    ],
    "chapter": "Chance and the price of calling"
  },
  {
    "id": "expected-value",
    "title": "One result versus an average",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "expected value",
      "EV"
    ],
    "pages": [
      {
        "title": "One result versus an average",
        "text": "**Expected value (EV)** means the average result if a decision were repeated across its possible outcomes. A good average does not stop one unlucky loss.",
        "visual": "pot",
        "hint": "**Expected value (EV)** means the average result if a decision were repeated across its possible outcomes. A good average does not stop one unlucky loss."
      },
      {
        "title": "Use that idea",
        "text": "If a choice gains 30 chips half the time and loses 10 half the time, the average is 10 chips: half of 30 minus half of 10. This simple example leaves out other complications.",
        "visual": "pot",
        "hint": "If a choice gains 30 chips half the time and loses 10 half the time, the average is 10 chips: half of 30 minus half of 10. This simple example leaves out other complications."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Half the time gain 30, half lose 10. Average?",
            "options": [
              "Gain 10",
              "Gain 20",
              "Lose 10"
            ],
            "answer": 0,
            "explanation": "15 minus 5 is an average gain of 10.",
            "cards": []
          },
          {
            "prompt": "Try this: Half the time gain 30, half lose 10. Average?",
            "options": [
              "Lose 10",
              "Gain 20",
              "Gain 10"
            ],
            "answer": 2,
            "explanation": "15 minus 5 is an average gain of 10.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can a positive-average decision lose once?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Expected value describes an average, not a promise.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can a positive-average decision lose once?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Expected value describes an average, not a promise.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "pot-odds-new"
    ],
    "chapter": "Chance and the price of calling"
  },
  {
    "id": "future-price",
    "title": "Future money is uncertain",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "implied odds",
      "fold equity",
      "semi-bluff"
    ],
    "pages": [
      {
        "title": "Future money is uncertain",
        "text": "**Implied odds** consider possible chips won later if you improve. **Fold equity** concerns the chance an opponent folds to your bet or raise. They describe different possibilities.",
        "visual": "pot",
        "hint": "**Implied odds** consider possible chips won later if you improve. **Fold equity** concerns the chance an opponent folds to your bet or raise. They describe different possibilities."
      },
      {
        "title": "Use that idea",
        "text": "Do not count imagined future chips as guaranteed. A draw can be useful in a bluff partly because it can improve when called; that is a **semi-bluff**.",
        "visual": "pot",
        "hint": "Do not count imagined future chips as guaranteed. A draw can be useful in a bluff partly because it can improve when called; that is a **semi-bluff**."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Possible chips won later belong to which idea?",
            "options": [
              "Implied odds",
              "A guaranteed payout"
            ],
            "answer": 0,
            "explanation": "Implied odds involve uncertain future action.",
            "cards": []
          },
          {
            "prompt": "Try this: Possible chips won later belong to which idea?",
            "options": [
              "A guaranteed payout",
              "Implied odds"
            ],
            "answer": 1,
            "explanation": "Implied odds involve uncertain future action.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "A draw that bets hoping for a fold, with a chance to improve when called, is…",
            "options": [
              "A semi-bluff",
              "Already a guaranteed winner"
            ],
            "answer": 0,
            "explanation": "A semi-bluff has both a fold possibility and improvement potential.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: A draw that bets hoping for a fold, with a chance to improve when called, is…",
            "options": [
              "Already a guaranteed winner",
              "A semi-bluff"
            ],
            "answer": 1,
            "explanation": "A semi-bluff has both a fold possibility and improvement potential.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "expected-value"
    ],
    "chapter": "Chance and the price of calling"
  },
  {
    "id": "three-bet-new",
    "title": "Three-bet does not mean triple",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "three-bet",
      "four-bet"
    ],
    "pages": [
      {
        "title": "Three-bet does not mean triple",
        "text": "The big blind counts as the first bet pre-flop. An opening raise is the second bet. A re-raise is the **three-bet**. Another raise after that is a **four-bet**.",
        "visual": "pot",
        "hint": "The big blind counts as the first bet pre-flop. An opening raise is the second bet. A re-raise is the **three-bet**. Another raise after that is a **four-bet**."
      },
      {
        "title": "Use that idea",
        "text": "“Three-bet” describes its place in the raising sequence. It does not specify three times a particular size, or three chips.",
        "visual": "pot",
        "hint": "“Three-bet” describes its place in the raising sequence. It does not specify three times a particular size, or three chips."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "An opening raise followed by a re-raise is called…",
            "options": [
              "A three-bet",
              "A call"
            ],
            "answer": 0,
            "explanation": "The re-raise is the third bet in that opening sequence.",
            "cards": []
          },
          {
            "prompt": "Try this: An opening raise followed by a re-raise is called…",
            "options": [
              "A call",
              "A three-bet"
            ],
            "answer": 1,
            "explanation": "The re-raise is the third bet in that opening sequence.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does “three-bet” by itself tell the exact chip size?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "It names the action sequence, not the size.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does “three-bet” by itself tell the exact chip size?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "It names the action sequence, not the size.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "future-price"
    ],
    "chapter": "Read the betting story"
  },
  {
    "id": "continuation-new",
    "title": "A follow-up bet",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "continuation bet",
      "c-bet"
    ],
    "pages": [
      {
        "title": "A follow-up bet",
        "text": "A **continuation bet**, or **c-bet**, is a bet on a later round by the player who raised on the previous round. The common example is a pre-flop raiser betting on the flop.",
        "visual": "flop",
        "hint": "A **continuation bet**, or **c-bet**, is a bet on a later round by the player who raised on the previous round. The common example is a pre-flop raiser betting on the flop."
      },
      {
        "title": "Use that idea",
        "text": "A c-bet may be for value or a bluff. The label tells you the betting story, not whether the player connected with the board.",
        "visual": "flop",
        "hint": "A c-bet may be for value or a bluff. The label tells you the betting story, not whether the player connected with the board."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The pre-flop raiser bets on the flop. Common label?",
            "options": [
              "Continuation bet",
              "Small blind"
            ],
            "answer": 0,
            "explanation": "They continued the earlier aggressive betting action.",
            "cards": []
          },
          {
            "prompt": "Try this: The pre-flop raiser bets on the flop. Common label?",
            "options": [
              "Small blind",
              "Continuation bet"
            ],
            "answer": 1,
            "explanation": "They continued the earlier aggressive betting action.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does the name c-bet prove a strong made hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "It can be for value or a bluff.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does the name c-bet prove a strong made hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "It can be for value or a bluff.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "three-bet-new"
    ],
    "chapter": "Read the betting story"
  },
  {
    "id": "texture-new",
    "title": "What draws does this board allow?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "board texture",
      "dry board",
      "wet board"
    ],
    "pages": [
      {
        "title": "What draws does this board allow?",
        "text": "**Board texture** describes the patterns and draws the shared cards make possible. A **dry** board offers fewer obvious draws; a **wet** board offers more connected ranks or matching suits.",
        "visual": [
          "9♥",
          "10♥",
          "J♣"
        ],
        "hint": "**Board texture** describes the patterns and draws the shared cards make possible. A **dry** board offers fewer obvious draws; a **wet** board offers more connected ranks or matching suits."
      },
      {
        "title": "Use that idea",
        "text": "9♥ 10♥ J♣ offers several possible straights and heart draws. This does not prove an opponent has one. Read possibilities alongside their range and actions.",
        "visual": [
          "9♥",
          "10♥",
          "J♣"
        ],
        "hint": "9♥ 10♥ J♣ offers several possible straights and heart draws. This does not prove an opponent has one. Read possibilities alongside their range and actions."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "9♥ 10♥ J♣ offers many draws or few?",
            "options": [
              "Many",
              "None"
            ],
            "answer": 0,
            "explanation": "Connected ranks and two hearts create possible draws.",
            "cards": [
              "9♥",
              "10♥",
              "J♣"
            ]
          },
          {
            "prompt": "Try this: 9♥ 10♥ J♣ offers many draws or few?",
            "options": [
              "None",
              "Many"
            ],
            "answer": 1,
            "explanation": "Connected ranks and two hearts create possible draws.",
            "cards": [
              "9♥",
              "10♥",
              "J♣"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a wet board prove someone completed a straight?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A possible pattern is not evidence of particular private cards.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a wet board prove someone completed a straight?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A possible pattern is not evidence of particular private cards.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "continuation-new"
    ],
    "chapter": "Read the betting story"
  },
  {
    "id": "nuts-blockers",
    "title": "The nuts and blockers",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "nuts",
      "blocker"
    ],
    "pages": [
      {
        "title": "The nuts and blockers",
        "text": "The **nuts** are the best possible hand on the current board. A **blocker** is a card you hold that removes some possibilities from an opponent’s range.",
        "visual": "turn",
        "hint": "The **nuts** are the best possible hand on the current board. A **blocker** is a card you hold that removes some possibilities from an opponent’s range."
      },
      {
        "title": "Use that idea",
        "text": "Holding A♥ means an opponent cannot hold A♥ too. That can remove some possible high heart flushes. A blocker does not prove they will fold, and today’s nuts can change when another shared card arrives.",
        "visual": "turn",
        "hint": "Holding A♥ means an opponent cannot hold A♥ too. That can remove some possible high heart flushes. A blocker does not prove they will fold, and today’s nuts can change when another shared card arrives."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "You hold A♥. Can an opponent hold that exact A♥ too?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "There is only one ace of hearts in the deck.",
            "cards": [
              "A♥"
            ]
          },
          {
            "prompt": "Try this: You hold A♥. Can an opponent hold that exact A♥ too?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "There is only one ace of hearts in the deck.",
            "cards": [
              "A♥"
            ]
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can the best possible hand change when a new shared card arrives?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "The new card can create stronger possibilities.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can the best possible hand change when a new shared card arrives?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "The new card can create stronger possibilities.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "texture-new"
    ],
    "chapter": "Read the betting story"
  },
  {
    "id": "effective-new",
    "title": "How much can these players contest?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "effective stack"
    ],
    "pages": [
      {
        "title": "How much can these players contest?",
        "text": "The **effective stack** between two players is the smaller stack available for them to contest. If one has 80 and the other 200, they cannot each win 200 from one another in this hand.",
        "visual": "pot",
        "hint": "The **effective stack** between two players is the smaller stack available for them to contest. If one has 80 and the other 200, they cannot each win 200 from one another in this hand."
      },
      {
        "title": "Use that idea",
        "text": "Between those two players, the smaller 80 limits the matched contribution. Extra unmatched chips are not secretly won by the shorter player.",
        "visual": "pot",
        "hint": "Between those two players, the smaller 80 limits the matched contribution. Extra unmatched chips are not secretly won by the shorter player."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Stacks are 80 and 200. Their effective stack is…",
            "options": [
              "80",
              "200",
              "280"
            ],
            "answer": 0,
            "explanation": "The smaller stack limits matched betting between them.",
            "cards": []
          },
          {
            "prompt": "Try this: Stacks are 80 and 200. Their effective stack is…",
            "options": [
              "280",
              "200",
              "80"
            ],
            "answer": 2,
            "explanation": "The smaller stack limits matched betting between them.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can the 80-stack player win 200 contributed by that one opponent?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Only matched amounts are contested between those players.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can the 80-stack player win 200 contributed by that one opponent?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Only matched amounts are contested between those players.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "nuts-blockers"
    ],
    "chapter": "Follow every chip"
  },
  {
    "id": "side-pot-new",
    "title": "A separate side pot",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "side pot",
      "main pot"
    ],
    "pages": [
      {
        "title": "A separate side pot",
        "text": "With three or more players, a short all-in stack can create a **main pot** everyone is eligible for. Extra chips matched only by bigger stacks form a **side pot**.",
        "visual": "pot",
        "hint": "With three or more players, a short all-in stack can create a **main pot** everyone is eligible for. Extra chips matched only by bigger stacks form a **side pot**."
      },
      {
        "title": "Use that idea",
        "text": "If A puts in 50 and B and C each put in 100, the main pot is 150. The extra 50 from B and 50 from C make a 100 side pot. A cannot win that side pot.",
        "visual": "pot",
        "hint": "If A puts in 50 and B and C each put in 100, the main pot is 150. The extra 50 from B and 50 from C make a 100 side pot. A cannot win that side pot."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A=50, B=100, C=100. What is the main pot?",
            "options": [
              "150",
              "250",
              "100"
            ],
            "answer": 0,
            "explanation": "Each player contributes 50 to the main pot.",
            "cards": []
          },
          {
            "prompt": "Try this: A=50, B=100, C=100. What is the main pot?",
            "options": [
              "100",
              "250",
              "150"
            ],
            "answer": 2,
            "explanation": "Each player contributes 50 to the main pot.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can A win the extra pot contested only by B and C?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A did not match those extra contributions.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can A win the extra pot contested only by B and C?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A did not match those extra contributions.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "effective-new"
    ],
    "chapter": "Follow every chip"
  },
  {
    "id": "returned-new",
    "title": "An unmatched amount comes back",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "uncalled bet"
    ],
    "pages": [
      {
        "title": "An unmatched amount comes back",
        "text": "An **uncalled bet** is not matched by another player. The unmatched part is returned to its owner rather than being counted as a prize won from someone else.",
        "visual": "pot",
        "hint": "An **uncalled bet** is not matched by another player. The unmatched part is returned to its owner rather than being counted as a prize won from someone else."
      },
      {
        "title": "Use that idea",
        "text": "With no earlier pot, A puts in 100 and B can match only 60. Return A’s unmatched 40; the contested pot contains 60 from each, or 120.",
        "visual": "pot",
        "hint": "With no earlier pot, A puts in 100 and B can match only 60. Return A’s unmatched 40; the contested pot contains 60 from each, or 120."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A puts in 100, B matches 60. How much returns to A?",
            "options": [
              "40",
              "60",
              "100"
            ],
            "answer": 0,
            "explanation": "100 minus the matched 60 leaves 40 uncalled.",
            "cards": []
          },
          {
            "prompt": "Try this: A puts in 100, B matches 60. How much returns to A?",
            "options": [
              "100",
              "60",
              "40"
            ],
            "answer": 2,
            "explanation": "100 minus the matched 60 leaves 40 uncalled.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "With no earlier pot, what amount is contested?",
            "options": [
              "120",
              "160",
              "200"
            ],
            "answer": 0,
            "explanation": "Only the two matched amounts of 60 are contested.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: With no earlier pot, what amount is contested?",
            "options": [
              "200",
              "160",
              "120"
            ],
            "answer": 2,
            "explanation": "Only the two matched amounts of 60 are contested.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "side-pot-new"
    ],
    "chapter": "Follow every chip"
  },
  {
    "id": "net-gain-new",
    "title": "The pot is not the profit",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♦",
    "introduces": [
      "net gain"
    ],
    "pages": [
      {
        "title": "The pot is not the profit",
        "text": "**Net gain** means how many more chips you finish with than you started with. The pot you receive includes your own contributions, so the whole pot is not new profit.",
        "visual": "pot",
        "hint": "**Net gain** means how many more chips you finish with than you started with. The pot you receive includes your own contributions, so the whole pot is not new profit."
      },
      {
        "title": "Use that idea",
        "text": "Owen starts with 200, contributes 40, then receives a 100 pot. He ends with 260, a net gain of 60. He got his own 40 back as part of the 100.",
        "visual": "pot",
        "hint": "Owen starts with 200, contributes 40, then receives a 100 pot. He ends with 260, a net gain of 60. He got his own 40 back as part of the 100."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Start 200, put in 40, receive 100. Finish with…",
            "options": [
              "260",
              "300",
              "240"
            ],
            "answer": 0,
            "explanation": "200 minus 40 plus 100 equals 260.",
            "cards": []
          },
          {
            "prompt": "Try this: Start 200, put in 40, receive 100. Finish with…",
            "options": [
              "240",
              "300",
              "260"
            ],
            "answer": 2,
            "explanation": "200 minus 40 plus 100 equals 260.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "What is the net gain?",
            "options": [
              "60",
              "100",
              "40"
            ],
            "answer": 0,
            "explanation": "Finishing 260 minus starting 200 is 60.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: What is the net gain?",
            "options": [
              "40",
              "100",
              "60"
            ],
            "answer": 2,
            "explanation": "Finishing 260 minus starting 200 is 60.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "returned-new"
    ],
    "chapter": "Follow every chip"
  },
  {
    "id": "formats-new",
    "title": "Cash games and tournaments",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "cash game",
      "tournament",
      "buy-in"
    ],
    "pages": [
      {
        "title": "Cash games and tournaments",
        "text": "In a **cash game**, chips represent money at the stated table stakes. In a **tournament**, players enter an event, usually with a **buy-in**, and compete for finishing-place prizes. Tournament chips are not cash you can redeem one-for-one.",
        "visual": "pot",
        "hint": "In a **cash game**, chips represent money at the stated table stakes. In a **tournament**, players enter an event, usually with a **buy-in**, and compete for finishing-place prizes. Tournament chips are not cash you can redeem one-for-one."
      },
      {
        "title": "Use that idea",
        "text": "Winning 50,000 tournament chips does not mean winning £50,000. Tournament prizes depend on the event’s payout rules and your finish.",
        "visual": "pot",
        "hint": "Winning 50,000 tournament chips does not mean winning £50,000. Tournament prizes depend on the event’s payout rules and your finish."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "50,000 tournament chips automatically equal £50,000 cash.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explanation": "Tournament chips do not have a fixed one-to-one cash value.",
            "cards": []
          },
          {
            "prompt": "Try this: 50,000 tournament chips automatically equal £50,000 cash.",
            "options": [
              "False",
              "True"
            ],
            "answer": 0,
            "explanation": "Tournament chips do not have a fixed one-to-one cash value.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Which format usually awards prizes by finishing position?",
            "options": [
              "Tournament",
              "Cash game"
            ],
            "answer": 0,
            "explanation": "Tournament payouts depend on finishing places.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Which format usually awards prizes by finishing position?",
            "options": [
              "Cash game",
              "Tournament"
            ],
            "answer": 1,
            "explanation": "Tournament payouts depend on finishing places.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "net-gain-new"
    ],
    "chapter": "Understand a tournament"
  },
  {
    "id": "blind-levels-new",
    "title": "Blinds can rise",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "blind level",
      "ante"
    ],
    "pages": [
      {
        "title": "Blinds can rise",
        "text": "A tournament **blind level** sets the current required blind amounts, which rise at scheduled times. An **ante** is another required starting contribution, separate from the live blind bet.",
        "visual": "pot",
        "hint": "A tournament **blind level** sets the current required blind amounts, which rise at scheduled times. An **ante** is another required starting contribution, separate from the live blind bet."
      },
      {
        "title": "Use that idea",
        "text": "Some events use a big-blind ante collected from one player for the table. That ante joins the pot, but does not reduce the live amount needed to call. Check the event’s structure.",
        "visual": "pot",
        "hint": "Some events use a big-blind ante collected from one player for the table. That ante joins the pot, but does not reduce the live amount needed to call. Check the event’s structure."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The big blind doubles while your chips stay unchanged. Is your stack still worth as many big blinds?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Each big blind now costs twice as many chips.",
            "cards": []
          },
          {
            "prompt": "Try this: The big blind doubles while your chips stay unchanged. Is your stack still worth as many big blinds?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Each big blind now costs twice as many chips.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a separate ante count as your live call contribution?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "The ante is separate from matching the live bet.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a separate ante count as your live call contribution?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "The ante is separate from matching the live bet.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "formats-new"
    ],
    "chapter": "Understand a tournament"
  },
  {
    "id": "bb-unit-new",
    "title": "A stack measured in BB",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [],
    "pages": [
      {
        "title": "A stack measured in BB",
        "text": "**BB** can name a seat or a unit. To measure a stack in big blinds, divide its chips by the current big blind. 30,000 chips with a 1,000 BB is **30 BB**.",
        "visual": "pot",
        "hint": "**BB** can name a seat or a unit. To measure a stack in big blinds, divide its chips by the current big blind. 30,000 chips with a 1,000 BB is **30 BB**."
      },
      {
        "title": "Use that idea",
        "text": "If the big blind rises to 2,000 and the stack remains 30,000, it is now 15 BB. No chips disappeared; the measuring unit changed.",
        "visual": "pot",
        "hint": "If the big blind rises to 2,000 and the stack remains 30,000, it is now 15 BB. No chips disappeared; the measuring unit changed."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "30,000 chips with a 1,000 BB equals…",
            "options": [
              "30 BB",
              "3 BB",
              "300 BB"
            ],
            "answer": 0,
            "explanation": "30,000 divided by 1,000 equals 30.",
            "cards": []
          },
          {
            "prompt": "Try this: 30,000 chips with a 1,000 BB equals…",
            "options": [
              "300 BB",
              "3 BB",
              "30 BB"
            ],
            "answer": 2,
            "explanation": "30,000 divided by 1,000 equals 30.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "The same stack at a 2,000 BB equals…",
            "options": [
              "15 BB",
              "30 BB",
              "60 BB"
            ],
            "answer": 0,
            "explanation": "30,000 divided by 2,000 equals 15.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: The same stack at a 2,000 BB equals…",
            "options": [
              "60 BB",
              "30 BB",
              "15 BB"
            ],
            "answer": 2,
            "explanation": "30,000 divided by 2,000 equals 15.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "blind-levels-new"
    ],
    "chapter": "Understand a tournament"
  },
  {
    "id": "bubble-new",
    "title": "The bubble and prize jumps",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "money bubble",
      "prize jump"
    ],
    "pages": [
      {
        "title": "The bubble and prize jumps",
        "text": "The **money bubble** is near the boundary between unpaid and paid finishes. A **prize jump** is an increase in payout for finishing higher.",
        "visual": "pot",
        "hint": "The **money bubble** is near the boundary between unpaid and paid finishes. A **prize jump** is an increase in payout for finishing higher."
      },
      {
        "title": "Use that idea",
        "text": "A short stack may care about surviving to a paid place. But you need the actual payout structure, stacks and number of players left before claiming exactly what a decision is worth.",
        "visual": "pot",
        "hint": "A short stack may care about surviving to a paid place. But you need the actual payout structure, stacks and number of players left before claiming exactly what a decision is worth."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "The money bubble is near…",
            "options": [
              "The first paid places",
              "The first shared card"
            ],
            "answer": 0,
            "explanation": "It is the boundary between unpaid and paid tournament finishes.",
            "cards": []
          },
          {
            "prompt": "Try this: The money bubble is near…",
            "options": [
              "The first shared card",
              "The first paid places"
            ],
            "answer": 1,
            "explanation": "It is the boundary between unpaid and paid tournament finishes.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Do you need payout details to judge the cash importance of a decision?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Chip changes alone do not tell the prize consequences.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Do you need payout details to judge the cash importance of a decision?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Chip changes alone do not tell the prize consequences.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "bb-unit-new"
    ],
    "chapter": "Understand a tournament"
  },
  {
    "id": "icm-new",
    "title": "Tournament chips do not have equal cash value",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♠",
    "introduces": [
      "ICM"
    ],
    "pages": [
      {
        "title": "Tournament chips do not have equal cash value",
        "text": "**ICM**, short for Independent Chip Model, estimates tournament prize equity from stacks and payouts. It models a relationship between chips and possible prizes; it is not a promise of a finish.",
        "visual": "pot",
        "hint": "**ICM**, short for Independent Chip Model, estimates tournament prize equity from stacks and payouts. It models a relationship between chips and possible prizes; it is not a promise of a finish."
      },
      {
        "title": "Use that idea",
        "text": "A chip gain and an equal chip loss need not have equal cash effects near big payouts. ICM leaves out some real-world factors, such as future skill differences. Use it as a model, not a certainty.",
        "visual": "pot",
        "hint": "A chip gain and an equal chip loss need not have equal cash effects near big payouts. ICM leaves out some real-world factors, such as future skill differences. Use it as a model, not a certainty."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "ICM estimates…",
            "options": [
              "Prize equity from stacks and payouts",
              "Guaranteed finishing places"
            ],
            "answer": 0,
            "explanation": "ICM is a model of tournament prize equity.",
            "cards": []
          },
          {
            "prompt": "Try this: ICM estimates…",
            "options": [
              "Guaranteed finishing places",
              "Prize equity from stacks and payouts"
            ],
            "answer": 1,
            "explanation": "ICM is a model of tournament prize equity.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Must equal chip gains and losses have equal cash effects?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Tournament payouts make chip and cash value different.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Must equal chip gains and losses have equal cash effects?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Tournament payouts make chip and cash value different.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "bubble-new"
    ],
    "chapter": "Understand a tournament"
  },
  {
    "id": "graphics-new",
    "title": "Read a broadcast without mixing labels",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "broadcast graphic"
    ],
    "pages": [
      {
        "title": "Read a broadcast without mixing labels",
        "text": "A **broadcast graphic** may show private cards, stack, bet, pot and position. Read the label and unit before interpreting the number. K often means thousand: 25K is 25,000.",
        "visual": "table",
        "hint": "A **broadcast graphic** may show private cards, stack, bet, pot and position. Read the label and unit before interpreting the number. K often means thousand: 25K is 25,000."
      },
      {
        "title": "Use that idea",
        "text": "BB next to a name can mean the big-blind seat. 25 BB beside a stack usually measures chips in big-blind units. A faded player row may indicate a fold; confirm with its action label.",
        "visual": "table",
        "hint": "BB next to a name can mean the big-blind seat. 25 BB beside a stack usually measures chips in big-blind units. A faded player row may indicate a fold; confirm with its action label."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "25K usually means how many chips?",
            "options": [
              "25,000",
              "25",
              "2,500"
            ],
            "answer": 0,
            "explanation": "K commonly abbreviates thousand.",
            "cards": []
          },
          {
            "prompt": "Try this: 25K usually means how many chips?",
            "options": [
              "2,500",
              "25",
              "25,000"
            ],
            "answer": 2,
            "explanation": "K commonly abbreviates thousand.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Are a player’s stack and the pot the same pile?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Stack is chips left; pot is chips contested.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Are a player’s stack and the pot the same pile?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Stack is chips left; pot is chips contested.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "icm-new"
    ],
    "chapter": "Follow Owen’s stream"
  },
  {
    "id": "broadcast-percent",
    "title": "A percentage is not the result",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [],
    "pages": [
      {
        "title": "A percentage is not the result",
        "text": "A stream’s percentage usually estimates winning chances using the cards the graphic knows. A high percentage can still lose. Missing private cards or later cards can change the estimate.",
        "visual": "river",
        "hint": "A stream’s percentage usually estimates winning chances using the cards the graphic knows. A high percentage can still lose. Missing private cards or later cards can change the estimate."
      },
      {
        "title": "Use that idea",
        "text": "Treat the number as information about possible outcomes, not a claim the player already won. The final hand result requires the observed action or comparison.",
        "visual": "river",
        "hint": "Treat the number as information about possible outcomes, not a claim the player already won. The final hand result requires the observed action or comparison."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A player is shown at 90%. Have they already won?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A probability is not a completed result.",
            "cards": []
          },
          {
            "prompt": "Try this: A player is shown at 90%. Have they already won?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A probability is not a completed result.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can new cards change the percentages?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "New information changes possible outcomes.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can new cards change the percentages?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "New information changes possible outcomes.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "graphics-new"
    ],
    "chapter": "Follow Owen’s stream"
  },
  {
    "id": "broadcast-story",
    "title": "A replay is not always now",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♥",
    "introduces": [
      "replay",
      "stream delay"
    ],
    "pages": [
      {
        "title": "A replay is not always now",
        "text": "A **replay** shows earlier action. A **stream delay** means the pictures arrive after the table action actually happened. Neither tells you the current off-camera situation.",
        "visual": "table",
        "hint": "A **replay** shows earlier action. A **stream delay** means the pictures arrive after the table action actually happened. Neither tells you the current off-camera situation."
      },
      {
        "title": "Use that idea",
        "text": "One won pot cannot prove a player is up overall for the day. Describe the time period: this hand’s net gain, current stack, or a confirmed tournament finish.",
        "visual": "table",
        "hint": "One won pot cannot prove a player is up overall for the day. Describe the time period: this hand’s net gain, current stack, or a confirmed tournament finish."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Can one screenshot prove every earlier result today?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "It only shows limited information at a particular time.",
            "cards": []
          },
          {
            "prompt": "Try this: Can one screenshot prove every earlier result today?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "It only shows limited information at a particular time.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does a camera cut prove elimination?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Look for an explicit result rather than guessing.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does a camera cut prove elimination?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Look for an explicit result rather than guessing.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "broadcast-percent"
    ],
    "chapter": "Follow Owen’s stream"
  },
  {
    "id": "range-advantage-new",
    "title": "Whose possibilities fit this board?",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "range advantage"
    ],
    "pages": [
      {
        "title": "Whose possibilities fit this board?",
        "text": "A **range advantage** means one player’s set of plausible hands connects more strongly with a situation on average. It is not proof of one exact holding.",
        "visual": "flop",
        "hint": "A **range advantage** means one player’s set of plausible hands connects more strongly with a situation on average. It is not proof of one exact holding."
      },
      {
        "title": "Use that idea",
        "text": "A player can have the stronger range while holding a weak individual hand. Use observed actions and the board together; never confuse a range with revealed cards.",
        "visual": "flop",
        "hint": "A player can have the stronger range while holding a weak individual hand. Use observed actions and the board together; never confuse a range with revealed cards."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Does a range advantage prove one exact strong hand?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "It describes a set of possibilities on average.",
            "cards": []
          },
          {
            "prompt": "Try this: Does a range advantage prove one exact strong hand?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "It describes a set of possibilities on average.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Can the stronger range still include weak hands?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "A range contains many different individual holdings.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Can the stronger range still include weak hands?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "A range contains many different individual holdings.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "broadcast-story"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "balance-exploit-new",
    "title": "Balanced and opponent-specific play",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "balanced strategy",
      "exploitative strategy"
    ],
    "pages": [
      {
        "title": "Balanced and opponent-specific play",
        "text": "A **balanced strategy** mixes actions to avoid obvious patterns opponents can use. An **exploitative strategy** adjusts to an observed opponent tendency. Neither is a magic guarantee.",
        "visual": "table",
        "hint": "A **balanced strategy** mixes actions to avoid obvious patterns opponents can use. An **exploitative strategy** adjusts to an observed opponent tendency. Neither is a magic guarantee."
      },
      {
        "title": "Use that idea",
        "text": "If evidence shows someone folds unusually often, a player may adjust. A guess from one hand is weak evidence; repeated reliable observations matter.",
        "visual": "table",
        "hint": "If evidence shows someone folds unusually often, a player may adjust. A guess from one hand is weak evidence; repeated reliable observations matter."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Adjusting to an observed habit is…",
            "options": [
              "Exploitative strategy",
              "Proof of hidden cards"
            ],
            "answer": 0,
            "explanation": "It responds to an opponent’s demonstrated tendency.",
            "cards": []
          },
          {
            "prompt": "Try this: Adjusting to an observed habit is…",
            "options": [
              "Proof of hidden cards",
              "Exploitative strategy"
            ],
            "answer": 1,
            "explanation": "It responds to an opponent’s demonstrated tendency.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Is one surprising result enough to know every opponent habit?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "A single outcome is weak evidence.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Is one surprising result enough to know every opponent habit?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "A single outcome is weak evidence.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "range-advantage-new"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "variance-new",
    "title": "Results move around the average",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "variance"
    ],
    "pages": [
      {
        "title": "Results move around the average",
        "text": "**Variance** is the natural swing in results around an average expectation. A well-reasoned choice can lose several times; a poor choice can get lucky.",
        "visual": "river",
        "hint": "**Variance** is the natural swing in results around an average expectation. A well-reasoned choice can lose several times; a poor choice can get lucky."
      },
      {
        "title": "Use that idea",
        "text": "Review the information and reasoning available at the time, not only the result you know afterward. Repeated practice is more useful than labelling yourself good or bad from one hand.",
        "visual": "river",
        "hint": "Review the information and reasoning available at the time, not only the result you know afterward. Repeated practice is more useful than labelling yourself good or bad from one hand."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "A sound decision loses. Does that alone prove it was bad?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "One outcome does not establish decision quality.",
            "cards": []
          },
          {
            "prompt": "Try this: A sound decision loses. Does that alone prove it was bad?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "One outcome does not establish decision quality.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "What should a review consider?",
            "options": [
              "Information available when deciding",
              "Only the final card"
            ],
            "answer": 0,
            "explanation": "Review the actual decision situation.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: What should a review consider?",
            "options": [
              "Only the final card",
              "Information available when deciding"
            ],
            "answer": 1,
            "explanation": "Review the actual decision situation.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "balance-exploit-new"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "bankroll-new",
    "title": "Keep learning separate from risky spending",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "bankroll",
      "tilt"
    ],
    "pages": [
      {
        "title": "Keep learning separate from risky spending",
        "text": "A **bankroll** is money set aside for poker, separate from essential spending. **Tilt** means emotions are disrupting decisions. Studying does not require risking real money.",
        "visual": "pot",
        "hint": "A **bankroll** is money set aside for poker, separate from essential spending. **Tilt** means emotions are disrupting decisions. Studying does not require risking real money."
      },
      {
        "title": "Use that idea",
        "text": "Use play chips or these exercises to practise. If frustrated, pause instead of chasing losses. A responsible limit is one you can afford to lose without harming essential needs.",
        "visual": "pot",
        "hint": "Use play chips or these exercises to practise. If frustrated, pause instead of chasing losses. A responsible limit is one you can afford to lose without harming essential needs."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "Do you need to risk real money to practise these skills?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Visual exercises and play chips let you practise without stakes.",
            "cards": []
          },
          {
            "prompt": "Try this: Do you need to risk real money to practise these skills?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Visual exercises and play chips let you practise without stakes.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "After frustration disrupts decisions, a useful next step is…",
            "options": [
              "Pause",
              "Chase the losses"
            ],
            "answer": 0,
            "explanation": "A break protects decision quality.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: After frustration disrupts decisions, a useful next step is…",
            "options": [
              "Chase the losses",
              "Pause"
            ],
            "answer": 1,
            "explanation": "A break protects decision quality.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "variance-new"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "live-etiquette-new",
    "title": "Clear actions at a real table",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "table etiquette"
    ],
    "pages": [
      {
        "title": "Clear actions at a real table",
        "text": "**Table etiquette** means clear, respectful conduct. Act in turn, protect your private cards, and say your intended raise amount clearly before moving chips. Ask the dealer when unsure.",
        "visual": "table",
        "hint": "**Table etiquette** means clear, respectful conduct. Act in turn, protect your private cards, and say your intended raise amount clearly before moving chips. Ask the dealer when unsure."
      },
      {
        "title": "Use that idea",
        "text": "Venue rules can decide ambiguous chip actions. Do not assume dropping one large chip silently always announces a raise. A tournament official or dealer applies the actual rules.",
        "visual": "table",
        "hint": "Venue rules can decide ambiguous chip actions. Do not assume dropping one large chip silently always announces a raise. A tournament official or dealer applies the actual rules."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "If a live-table rule is unclear, who should you ask?",
            "options": [
              "Dealer or tournament official",
              "A guess based on an app example"
            ],
            "answer": 0,
            "explanation": "The venue’s actual rules apply.",
            "cards": []
          },
          {
            "prompt": "Try this: If a live-table rule is unclear, who should you ask?",
            "options": [
              "A guess based on an app example",
              "Dealer or tournament official"
            ],
            "answer": 1,
            "explanation": "The venue’s actual rules apply.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Should you act before it is your turn?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Wait for your place in the action order.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Should you act before it is your turn?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Wait for your place in the action order.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "bankroll-new"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "other-variants-new",
    "title": "Other poker games change the rules",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [
      "Omaha",
      "Short Deck",
      "lowball"
    ],
    "pages": [
      {
        "title": "Other poker games change the rules",
        "text": "This course uses standard **Texas Hold’em**. **Omaha** requires exactly two private cards and three board cards for the five-card result. **Short Deck** removes lower cards and can change rankings. **Lowball** games reward low results under their own rules.",
        "visual": "table",
        "hint": "This course uses standard **Texas Hold’em**. **Omaha** requires exactly two private cards and three board cards for the five-card result. **Short Deck** removes lower cards and can change rankings. **Lowball** games reward low results under their own rules."
      },
      {
        "title": "Use that idea",
        "text": "Do not apply Hold’em rules blindly to another format. First identify the game and its exact rules. Knowing one version deeply gives you a base, not automatic mastery of every poker game.",
        "visual": "table",
        "hint": "Do not apply Hold’em rules blindly to another format. First identify the game and its exact rules. Knowing one version deeply gives you a base, not automatic mastery of every poker game."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "In Omaha, can you play zero private cards as in Hold’em?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Omaha uses exactly two private cards.",
            "cards": []
          },
          {
            "prompt": "Try this: In Omaha, can you play zero private cards as in Hold’em?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Omaha uses exactly two private cards.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Should you check a new format’s rules before applying Hold’em rankings?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explanation": "Formats can change card-use rules and ranking order.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Should you check a new format’s rules before applying Hold’em rankings?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 1,
            "explanation": "Formats can change card-use rules and ranking order.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "live-etiquette-new"
    ],
    "chapter": "Build better reasoning"
  },
  {
    "id": "capstone-new",
    "title": "Explain a whole decision",
    "subtitle": "Learn it. Try it. Keep it.",
    "icon": "♣",
    "introduces": [],
    "pages": [
      {
        "title": "Explain a whole decision",
        "text": "Start with what is known: game format, stacks, position, private and shared cards, and the betting story. Work out the best five cards, possible ranges, and the price. Separate facts from uncertain outcomes.",
        "visual": "river",
        "hint": "Start with what is known: game format, stacks, position, private and shared cards, and the betting story. Work out the best five cards, possible ranges, and the price. Separate facts from uncertain outcomes."
      },
      {
        "title": "Use that idea",
        "text": "Keep practising visual comparisons and explaining one decision at a time. Completing a course builds knowledge; expertise needs repeated application, feedback and study. No lesson can promise a win.",
        "visual": "river",
        "hint": "Keep practising visual comparisons and explaining one decision at a time. Completing a course builds knowledge; expertise needs repeated application, feedback and study. No lesson can promise a win."
      }
    ],
    "concepts": [
      {
        "id": "idea1",
        "variants": [
          {
            "prompt": "What should you distinguish in a hand explanation?",
            "options": [
              "Observed facts and uncertain possibilities",
              "Nothing; every guess is certain"
            ],
            "answer": 0,
            "explanation": "Good analysis separates evidence from inference.",
            "cards": []
          },
          {
            "prompt": "Try this: What should you distinguish in a hand explanation?",
            "options": [
              "Nothing; every guess is certain",
              "Observed facts and uncertain possibilities"
            ],
            "answer": 1,
            "explanation": "Good analysis separates evidence from inference.",
            "cards": []
          }
        ]
      },
      {
        "id": "idea2",
        "variants": [
          {
            "prompt": "Does finishing a course guarantee expert results or profit?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explanation": "Expertise takes practice; results remain uncertain.",
            "cards": []
          },
          {
            "prompt": "Another example to think through: Does finishing a course guarantee expert results or profit?",
            "options": [
              "No",
              "Yes"
            ],
            "answer": 0,
            "explanation": "Expertise takes practice; results remain uncertain.",
            "cards": []
          }
        ]
      }
    ],
    "prerequisites": [
      "other-variants-new"
    ],
    "chapter": "Build better reasoning"
  }
];
export const courseStageSpecs=[
  {
    "id": "course-cards",
    "title": "Read the cards",
    "subtitle": "A compact recap. Your completed card basics stay completed.",
    "icon": "♣",
    "lessonIds": [
      "deck",
      "red",
      "black",
      "read",
      "ranks"
    ]
  },
  {
    "id": "course-first-hand",
    "title": "Your first five-card hand",
    "subtitle": "A hand, high card, and one pair. Nothing beyond that yet.",
    "icon": "♦",
    "lessonIds": [
      "five-card-hand",
      "high-card",
      "hand-pair"
    ]
  },
  {
    "id": "course-patterns",
    "title": "Build the next patterns",
    "subtitle": "Two pair, three matching cards, then a straight.",
    "icon": "♠",
    "lessonIds": [
      "hand-two-pair",
      "hand-trips",
      "hand-straight"
    ]
  },
  {
    "id": "course-bigger-patterns",
    "title": "Add stronger patterns",
    "subtitle": "Learn each pattern before it appears in a comparison.",
    "icon": "♥",
    "lessonIds": [
      "hand-flush",
      "hand-full-house",
      "hand-quads"
    ]
  },
  {
    "id": "course-rankings",
    "title": "Finish the ranking ladder",
    "subtitle": "The top patterns, then a visual ranking challenge.",
    "icon": "♣",
    "lessonIds": [
      "hand-straight-flush",
      "hand-royal",
      "rank-ladder"
    ]
  },
  {
    "id": "course-ties",
    "title": "When the categories match",
    "subtitle": "Pair values, spare cards, and equal five-card results.",
    "icon": "♦",
    "lessonIds": [
      "tie-pairs",
      "tie-kickers",
      "tie-five"
    ]
  },
  {
    "id": "course-shared",
    "title": "Build a Texas Hold’em hand",
    "subtitle": "Private cards, shared cards, and choosing five from seven.",
    "icon": "♠",
    "lessonIds": [
      "private-shared",
      "best-five-seven",
      "board-shared-tie"
    ]
  },
  {
    "id": "course-chips",
    "title": "Meet the chips and choices",
    "subtitle": "A stack, a pot, giving up, and matching a bet.",
    "icon": "♥",
    "lessonIds": [
      "stack-pot",
      "round-basics",
      "bet-fold",
      "check-call"
    ]
  },
  {
    "id": "course-bets",
    "title": "Read bets without guessing",
    "subtitle": "Raises, all-in, and the two ways a hand can end.",
    "icon": "♣",
    "lessonIds": [
      "raise-call-total",
      "all-in",
      "win-two-ways"
    ]
  },
  {
    "id": "course-opening",
    "title": "Start a hand properly",
    "subtitle": "The button, forced bets, and what pre-flop is for.",
    "icon": "♦",
    "lessonIds": [
      "dealer-button",
      "small-big-blind",
      "pre-flop"
    ]
  },
  {
    "id": "course-streets",
    "title": "Watch the shared cards arrive",
    "subtitle": "One stage at a time, with a betting round between them.",
    "icon": "♠",
    "lessonIds": [
      "flop-only",
      "turn-only",
      "river-only"
    ]
  },
  {
    "id": "course-order",
    "title": "Finish a hand and follow turns",
    "subtitle": "Showdown, acting order, and the two-player exception.",
    "icon": "♥",
    "lessonIds": [
      "showdown-only",
      "acting-order",
      "heads-up-only"
    ]
  },
  {
    "id": "course-starting",
    "title": "Understand a starting choice",
    "subtitle": "Matching suits, useful ranks, position, and possible hands.",
    "icon": "♣",
    "lessonIds": [
      "starting-shapes",
      "starting-selection",
      "position-information",
      "ranges-only"
    ]
  },
  {
    "id": "course-reasons",
    "title": "Why bet?",
    "subtitle": "Value, bluffs, and interpreting actions without certainty.",
    "icon": "♦",
    "lessonIds": [
      "value-only",
      "bluff-only"
    ]
  },
  {
    "id": "course-draws",
    "title": "Hands that still need help",
    "subtitle": "Recognise unfinished patterns before counting chances.",
    "icon": "♠",
    "lessonIds": [
      "made-and-draw",
      "outs-only",
      "straight-draws",
      "rough-chance-new"
    ]
  },
  {
    "id": "course-price",
    "title": "Chance and the price of calling",
    "subtitle": "Winning chances first, then pot odds and expected value.",
    "icon": "♥",
    "lessonIds": [
      "equity-only",
      "pot-odds-new",
      "expected-value",
      "future-price"
    ]
  },
  {
    "id": "course-bet-story",
    "title": "Read the betting story",
    "subtitle": "Three-bets, follow-up bets, textures, and the best possible hand.",
    "icon": "♣",
    "lessonIds": [
      "three-bet-new",
      "continuation-new",
      "texture-new",
      "nuts-blockers"
    ]
  },
  {
    "id": "course-pots",
    "title": "Follow every chip",
    "subtitle": "Effective stacks, side pots, returned bets and actual gains.",
    "icon": "♦",
    "lessonIds": [
      "effective-new",
      "side-pot-new",
      "returned-new",
      "net-gain-new"
    ]
  },
  {
    "id": "course-tournaments",
    "title": "Understand a tournament",
    "subtitle": "Different formats, rising blinds, BB stacks and prize pressure.",
    "icon": "♠",
    "lessonIds": [
      "formats-new",
      "blind-levels-new",
      "bb-unit-new",
      "bubble-new",
      "icm-new"
    ]
  },
  {
    "id": "course-broadcast",
    "title": "Follow Owen’s stream",
    "subtitle": "Read labels, percentages, and the story the screen actually supports.",
    "icon": "♥",
    "lessonIds": [
      "graphics-new",
      "broadcast-percent",
      "broadcast-story"
    ]
  },
  {
    "id": "course-deeper",
    "title": "Build better reasoning",
    "subtitle": "Advanced ideas, habits, other formats, and a practical finish.",
    "icon": "♣",
    "lessonIds": [
      "range-advantage-new",
      "balance-exploit-new",
      "variance-new",
      "bankroll-new",
      "live-etiquette-new",
      "other-variants-new",
      "capstone-new"
    ]
  }
];
