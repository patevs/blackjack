// index.js

// 'use strict';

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

import { Input } from './src/input.js';
import { Display } from './src/display.js';

import { InputInterruptedError } from './src/input-interrupted-error.js';

// CONSTANTS //

const log = console.log;
// const error = chalk.bold.red;
// const warning = chalk.hex('#FFA500'); // Orange color
const title = chalk.bold.green;

// ENTRY POINT //

/*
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
*/

// Application entry point.
//
// Responsible for coordinating the application:
// 1. Initialise the console interface.
// 2. Ask for the player's name.
// 3. Create a Game instance.
// 4. Start a round.
// 5. Handle the player's actions.
// 6. Display the round result.
// 7. Display the scoreboard.
// 8. Ask whether to replay.
// 9. Close the input interface when exiting.
async function main() {
  const input = new Input();
  const display = new Display();

  let playerName = 'Player';

  try {
    display.welcome();
    // Prompt the user to enter their name.
    playerName = await input.askName();
    // Initialise a new game.
    const game = new Game(playerName);

    let playing = true;

    // Outer loop — Game session
    while (playing) {
      // Start a new round.
      game.startRound();

      // Reveal the dealer's cards immediately if
      // the round ended with natural Blackjack.
      display.displayGame(game, game.roundActive);

      // Inner loop — Player turn
      // Handle the player's turn.
      while (game.roundActive) {
        const action = await input.askAction();

        if (action === 'HIT') {
          game.playerHit();
        } else {
          game.playerStand();
        }

        // Refresh the game display if the round
        // is still in progress.
        if (game.roundActive) {
          display.displayGame(game);
        }
      }

      // Display the completed round.
      display.displayResult(game);

      // Display cumulative session statistics.
      display.displayScoreboard(
        game.getScoreboard(),
        playerName
      );

      // Ask whether to start another round.
      playing = await input.askReplay();
    }

    display.goodbye(playerName);

  } catch (error) {
    // Distinguish intentional input interruption
    // from unexpected application errors.
    // if (error.name === 'InputInterruptedError') {
    if (error instanceof InputInterruptedError) {
      console.log('\nGame interrupted. Thanks for playing!');
    } else {
      console.error(
        '\nAn unexpected error occurred:',
        error.message
      );
      process.exitCode = 1;
    }

  } finally {
    // Ensures the readline interface is closed whether
    // the game finishes normally, is interrupted, or
    // encounters an unexpected error.
    input.close();
  }
}

main();

// EOF //
