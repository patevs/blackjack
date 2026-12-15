// src/dealer.js

import { Player } from './player.js';

// Dealer class.
// Represents the computer-controlled dealer.
// The dealer shares most of the functionality of a Player.
// However, the dealer has an additional responsibility:
// automatically playing according to the house rules.
//
// Dealer rules:
// - Dealer draws cards while their score is below 17.
// - Dealer stands at 17 or higher.
// - Dealer automatically busts when their score exceeds 21.
// - Dealer stands on soft 17 (Ace counted as 11).
export class Dealer extends Player {
  constructor() {
    super('Dealer');
  }

  playTurn(deck) {
    while (this.getScore() < 17 && !this.isBust()) {
      this.hit(deck);
    }

    if (!this.isBust()) {
      this.stand();
    }

    return this.getScore();
  }
}

// export default Dealer;
// export { Dealer };
