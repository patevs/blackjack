// src/deck.js

'use-strict'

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

// Deck class.
// Handles deck creation, shuffling and drawing.
// class Deck {
//   constructor() {}
//   createDeck() {}
//   shuffle() {}
//   drawCard() {}
// }

// EXPORTS //

// randomizedDeck()  --uncomment for testing (when using node index.js)

// module.exports = {
//   randomizedDeck:randomizedDeck
// }
// export const randomizedDeck = randomizedDeck;
// export default randomizedDeck;
export { randomizedDeck };

// EOF //
