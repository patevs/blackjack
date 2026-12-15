// src/hand.js

// Hand class.
// Handles hand management and score calculation.
// Responsible for managing a collection of cards and calculating its value.
//
// The Hand class manages the cards belonging to an individual player or dealer.
// Its responsibilities are:
// - Store cards.
// - Add cards to the hand.
// - Calculate the total score.
// - Adjust Ace values when necessary.
// - Identify Blackjack.
// - Identify busts.
// - Clear the hand for a new round.
class Hand {
  constructor() {
    this.cards = [];
  }
  // Add a card to this hand.
  addCard(card) {
    this.cards.push(card);
  }
  // Calculate the score for this hand.
  calculateScore() {
    let score = this.cards.reduce(
      (total, card) => total + card.value,
      0
    );

    let aceCount = this.cards.filter(
      card => card.rank === 'ACE'
    ).length;

    // Reduce Aces from 11 to 1 while the hand is over 21.
    while (score > 21 && aceCount > 0) {
      score -= 10;
      aceCount--;
    }

    return score;
  }
  // Check if this hand is a blackjack.
  isBlackjack() {
    return this.cards.length === 2 &&
      this.calculateScore() === 21;
  }
  // Check if this hand is a bust.
  isBust() {
    return this.calculateScore() > 21;
  }
  // Clear the cards from this hand.
  clear() {
    this.cards = [];
  }
}

// module.exports = {
//   Hand
// };
// export default Hand;
export { Hand };
