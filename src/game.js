// src/game.js

/**
 * Resources:
 *  https://www.w3schools.com/js/js_classes.asp
 *  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 */

// 'use-strict'

// IMPORTS //

// import readline from 'node:readline/promises';
// import { stdin, stdout } from 'node:process';

// https://github.com/sindresorhus/boxen
// const boxen = require('boxen');
// import boxen from "boxen";

// Deck of cards
// const doc = require('./deck');
import * as doc from './deck.js';
// import randomizedDeck from '../src/deck.js';

// Player model
// const Dealer = require('./player').Dealer;
// const Player = require('./player').Player;
// import { Dealer, Player } from './player.js';

import { Deck } from './deck.js';
import { Player } from './player.js';
import { Dealer } from './dealer.js';

// Possible round outcomes.
export const RESULTS = Object.freeze({
  PLAYER_WIN: 'PLAYER_WIN',
  DEALER_WIN: 'DEALER_WIN',
  DRAW: 'DRAW'
});

// Game class.
// Responsible for coordinating the game.
// Handles game orchestration and round management.
//
// The Game class is responsible for:
// - Initialising a new game.
// - Starting a new round.
// - Creating and shuffling a fresh deck.
// - Resetting the player and dealer.
// - Dealing two initial cards to each participant.
// - Handling natural Blackjack.
// - Managing player hit and stand actions.
// - Executing the dealer's turn.
// - Determining the winner.
// - Tracking the scoreboard.
// - Supporting multiple rounds.
class Game {
  constructor(playerName = 'Player', deckFactory = () => new Deck()) {
    // Inject the deck factory through the constructor.
    // This makes it possible to substitute predictable
    // decks during automated tests.
    this.deckFactory = deckFactory;

    // Current card deck
    this.deck = null;
    this._deck = doc.randomizedDeck();
    // Computer participant
    this._dealer = new Dealer();
    this.dealer = new Dealer();
    // Human participant
    this._player = new Player();
    this.player = new Player(playerName);

    // Whether a round is in progress
    this.roundActive = false;
    // Current round outcome
    this.result = null;

    // Session statistics
    // this.scoreboard = new Scoreboard();
    this.scoreboard = {
      totalRounds: 0,
      playerWins: 0,
      dealerWins: 0,
      draws: 0
    };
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
  startRound() {
    if (this.roundActive) {
      throw new Error('A round is already in progress.');
    }

    this.deck = this.deckFactory();
    this.deck.shuffle();

    this.player.reset();
    this.dealer.reset();

    this.result = null;
    this.roundActive = true;

    this.dealInitialCards();

    // Resolve natural Blackjack before the player acts.
    this.checkBlackjack();

    return this.result;
  }
  // Deal two cards to each participant
  dealInitialCards() {
    // Deal alternately between player and dealer.
    this.player.hit(this.deck);
    this.dealer.hit(this.deck);
    this.player.hit(this.deck);
    this.dealer.hit(this.deck);
  }
  // Handle initial natural Blackjack
  checkBlackjack() {
    const playerBlackjack = this.player.hasBlackjack();
    const dealerBlackjack = this.dealer.hasBlackjack();
    if (playerBlackjack && dealerBlackjack) {
      return this.endRound(RESULTS.DRAW);
    }
    if (playerBlackjack) {
      return this.endRound(RESULTS.PLAYER_WIN);
    }
    if (dealerBlackjack) {
      return this.endRound(RESULTS.DEALER_WIN);
    }
    return null;
  }
  // Process player hit
  playerHit() {
    this.ensureActiveRound();

    const card = this.player.hit(this.deck);

    if (this.player.isBust()) {
      this.endRound(RESULTS.DEALER_WIN);
    } else if (this.player.getScore() === 21) {
      // Automatically stand on 21.
      this.playerStand();
    }

    return card;
  }
  // Process player stand
  playerStand() {
    this.ensureActiveRound();
    this.player.stand();
    this.dealerTurn();

    // We need to call `endRound()` after determining the winner.
    // Otherwise, the result is returned but the scoreboard isn't
    // updated and the round remains active.
    return this.endRound(this.determineWinner());
  }
  // // playerTurn() {}
  // Execute dealer behaviour
  dealerTurn() {
    this.dealer.playTurn(this.deck);
  }
  // Evaluate round outcome
  determineWinner() {
    if (this.player.isBust()) {
      return RESULTS.DEALER_WIN;
    }
    if (this.dealer.isBust()) {
      return RESULTS.PLAYER_WIN;
    }
    if (this.player.getScore() > this.dealer.getScore()) {
      return RESULTS.PLAYER_WIN;
    }
    if (this.dealer.getScore() > this.player.getScore()) {
      return RESULTS.DEALER_WIN;
    }
    return RESULTS.DRAW;
  }
  // Finalise the round
  endRound(result) {
    if (!this.roundActive) {
      throw new Error('No active round to end.');
    }

    this.result = result;
    this.roundActive = false;
    this.scoreboard.totalRounds++;

    switch (result) {
      case RESULTS.PLAYER_WIN:
        this.scoreboard.playerWins++;
        break;
      case RESULTS.DEALER_WIN:
        this.scoreboard.dealerWins++;
        break;
      case RESULTS.DRAW:
        this.scoreboard.draws++;
        break;
      default:
        throw new Error(`Invalid game result: ${result}`);
    }

    return result;
  }
  // Returns game statistics
  getScoreboard() {
    return { ...this.scoreboard };
  }
  // Ensure there is a currently active round.
  ensureActiveRound() {
    if (!this.roundActive) {
      throw new Error('There is no active round.');
    }
  }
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
