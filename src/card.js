// src/card.js

'use-strict'

// Card representation:
// {
//   suit: 'HEARTS',
//   rank: 'ACE',
//   value: 11
// }

// CARD CLASS
class Card {
  constructor(suit, rank) {
    this.suit = suit;
    this.rank = rank;
    // this.value = value;
  }
}

// EXPORTS
module.exports = {
  Card
};
// export default { Card };

// EOF //
