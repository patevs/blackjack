/**
 *  * index.js
 */

'use strict';

// IMPORTS //

// const clear = require('clear');
// import clear from 'clear';

// https://github.com/chalk/chalk
// const chalk = require('chalk'); // CJS
import chalk from 'chalk'; // ESM

// Deck-o-cards
// const doc = require('./src/deck');
// import * as doc from '../src/deck.js';
// import randomizedDeck from '../src/deck.js';

// Player model
// const Player = require('./src/player').Player;

// Game model
// const Game = require('./src/Game').Game;
// import Game from './src/game.js';
import { Game } from './src/game.js';

// CONSTANTS //

const log = console.log;
// const error = chalk.bold.red;
// const warning = chalk.hex('#FFA500'); // Orange color
const title = chalk.bold.green;

// FUNCTIONS //

// ..

// ENTRY POINT //

(() => {
  //
  // require('clear')();
  // console.log("\n --- BLACKJACK --- \n");
  log("\n --- " + title("BLACKJACK") + " --- \n");
  // Create new game
  // const game = new Game();
  // Start game
  // game.play();
  new Game().play();
  //
})();

// EOF //
