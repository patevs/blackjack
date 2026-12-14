// src/deck.js

// // Frozen object enum — immutable and self-documenting
// Object.freeze({});

/*
const suits = {
  spades: '♠', // '♠️'
  hearts: '♥', // '❤️'
  diamonds: '♦', // '♦️'
  clubs: '♣' // '♣️'
};

const cards = [
  { rank: 'Ace', value: 11 },
  { rank: 'Two', value: 2 },
  { rank: 'Three', value: 3 },
  { rank: 'Four', value: 4 },
  { rank: 'Five', value: 5 },
  { rank: 'Six', value: 6 },
  { rank: 'Seven', value: 7 },
  { rank: 'Eight', value: 8 },
  { rank: 'Nine', value: 9 },
  { rank: 'Ten', value: 10 },
  { rank: 'Jack', value: 10 },
  { rank: 'Queen', value: 10 },
  { rank: 'King', value: 10 }
];
*/

// FUNCTIONS //

const randomizedDeck = () => {

  var deck = [
      ["❤️", "Ace", 11],
      ["❤️", "Two", 2],
      ["❤️", "Three", 3],
      ["❤️", "Four", 4],
      ["❤️", "Five", 5],
      ["❤️", "Six", 6],
      ["❤️", "Seven", 7],
      ["❤️", "Eight", 8],
      ["❤️", "Nine", 9],
      ["❤️", "Ten", 10],
      ["❤️", "Jack", 10],
      ["❤️", "Queen", 10],
      ["❤️", "King", 10],
      ["♠️", "Ace", 11],
      ["♠️", "Two", 2],
      ["♠️", "Three", 3],
      ["♠️", "Four", 4],
      ["♠️", "Five", 5],
      ["♠️", "Six", 6],
      ["♠️", "Seven", 7],
      ["♠️", "Eight", 8],
      ["♠️", "Nine", 9],
      ["♠️", "Ten", 10],
      ["♠️", "Jack", 10],
      ["♠️", "Queen", 10],
      ["♠️", "King", 10],
      ["♦️", "Ace", 11],
      ["♦️", "Two", 2],
      ["♦️", "Three", 3],
      ["♦️", "Four", 4],
      ["♦️", "Five", 5],
      ["♦️", "Six", 6],
      ["♦️", "Seven", 7],
      ["♦️", "Eight", 8],
      ["♦️", "Nine", 9],
      ["♦️", "Ten", 10],
      ["♦️", "Jack", 10],
      ["♦️", "Queen", 10],
      ["♦️", "King", 10],
      ["♣️", "Ace", 11],
      ["♣️", "Two", 2],
      ["♣️", "Three", 3],
      ["♣️", "Four", 4],
      ["♣️", "Five", 5],
      ["♣️", "Six", 6],
      ["♣️", "Seven", 7],
      ["♣️", "Eight", 8],
      ["♣️", "Nine", 9],
      ["♣️", "Ten", 10],
      ["♣️", "Jack", 10],
      ["♣️", "Queen", 10],
      ["♣️", "King", 10],
  ]

  return shuffleDeck(deck);
};

const shuffleDeck = (deck) => {
  var i = 0
    , j = 0
    , temp = null

  for (i = deck.length - 1; i > 0; i -= 1) {
    j = Math.floor(Math.random() * (i + 1))
    temp = deck[i]
    deck[i] = deck[j]
    deck[j] = temp
  }
  // console.log(deck)  --uncomment for testing (when using $ node index.js)
  return deck
};

const SUITS = ['HEARTS', 'DIAMONDS', 'CLUBS', 'SPADES'];

const RANKS = [
  '2', '3', '4', '5', '6', '7', '8', '9', '10',
  'JACK', 'QUEEN', 'KING', 'ACE'
];

// Deck class.
// Handles deck creation, shuffling and drawing.
//
// The Deck class has four primary responsibilities:
// 1. Generate a standard 52-card deck.
// 2. Shuffle the cards.
// 3. Draw cards from the deck.
// 4. Report the number of remaining cards.
class Deck {
  constructor(random = Math.random) {
    // `random` is injectable, making shuffle
    // behaviour easier to test deterministically.
    this.random = random;
    this.cards = this.createDeck();
  }
  // Generates the deck
  createDeck() {
    const cards = [];
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        let value;

        if (rank === 'ACE') {
          value = 11;
        } else if (['JACK', 'QUEEN', 'KING'].includes(rank)) {
          value = 10;
        } else {
          value = Number(rank);
        }

        cards.push({ suit, rank, value });
      }
    }
    return cards;
  }
  // Modifies the existing deck and
  // returns `this` for method chaining.
  shuffle() {
    // Fisher-Yates shuffle
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1));

      [this.cards[i], this.cards[j]] =
        [this.cards[j], this.cards[i]];
    }
    return this;
  }
  // Removes the top card using `pop()`.
  drawCard() {
    if (this.cards.length === 0) {
      throw new Error('Cannot draw from an empty deck.');
    }
    return this.cards.pop();
  }
  // Returns the number of remaining cards in the deck.
  get remainingCards() {
    return this.cards.length;
  }
}

// EXPORTS //

// randomizedDeck()  --uncomment for testing (when using node index.js)

// module.exports = {
//   randomizedDeck:randomizedDeck
// }
// export const randomizedDeck = randomizedDeck;
// export default randomizedDeck;
export { Deck, randomizedDeck };

// EOF //
