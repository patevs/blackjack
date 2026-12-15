// src/game.js

/**
 * Resources:
 *  https://www.w3schools.com/js/js_classes.asp
 *  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 */

'use-strict'

// IMPORTS //

// import readline from 'node:readline/promises';
// import { stdin, stdout } from 'node:process';

// https://github.com/sindresorhus/boxen
// const boxen = require('boxen');
// import boxen from "boxen";

// Deck of cards
// const doc = require('./deck');
import * as doc from '../src/deck.js';
// import randomizedDeck from '../src/deck.js';
// import { Deck } from './deck.js';

// Player model
// const Dealer = require('./player').Dealer;
// const Player = require('./player').Player;
import { Dealer, Player } from './player.js';

// Game class.
// Responsible for coordinating the game.
// Handles game orchestration and round management.
class Game {
  constructor() {
    this._deck = doc.randomizedDeck();
    this._dealer = new Dealer();
    this._player = new Player();
  }
  // Functions
  play() {
    // Deal a hand
    this.dealHand();
    this.playHand();
  }
  dealHand() {
    // Handle edge cases
    // if(deck.length < 9) process.exit();
    // Burn a card
    this._deck.pop();
    // console.log(deck.length);

    // Deal to player first
    this._player.addCardToHand(this._deck.pop());
    this._dealer.addCardToHand(this._deck.pop());
    this._player.addCardToHand(this._deck.pop());
    this._dealer.addCardToHand(this._deck.pop());

    // Display dealers hand
    this._dealer.printHand();
    // Display players hand
    this._player.printHand();
  }
  playHand() {
    // console.log("Playing Hand...");
    // console.log(boxen('unicorn', {padding: 1, margin: 1, borderStyle: 'double'}));
    // const rl = readline.createInterface({
    //   input: stdin,
    //   output: stdout
    // });
    // const answer = await rl.question('Hit or stand? ');
  }
  // Start the game session
  // start() {}
  // Initialise deck, player and dealer
  // startRound() {}
  // Deal two cards to each participant
  // dealInitialCards() {}
  // Handle initial natural Blackjack
  // checkBlackjack() {}
  // // playerTurn() {}
  // // dealerTurn() {}
  // Evaluate round outcome
  // determineWinner() {}
  // Finalise the round
  // endRound() {}
  // Handle replay
  // playAgain() {}
}

// EXPORTS //

// Named exports: Multiple per file; import names must match exactly
// export { add } / import { add } from './math.js'
// Default export: At most one per module; imported under any name
// export default fn / import anything from './file.js'

// module.exports = {
//   Game
// };
// export default Game;
export { Game };

// EOF //
