// src/input.js

import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import { InputInterruptedError } from './input-interrupted-error.js';

// Input class.
// Handles console input and validation.
//
// This module will be responsible for:
// - Reading console input.
// - Validating menu selections.
// - Asking whether the player wants to replay.
// - Handling invalid input.
export class Input {
  constructor() {
    this.rl = readline.createInterface({
      input: stdin,
      output: stdout
    });

    // Closed-state flag
    // Used to prevent the application from trying
    // to ask questions after the readline interface
    // has been closed.
    this.closed = false;

    // Register terminal interruption handlers.
    this.rl.on('SIGINT', () => {
      this.close();
    });
    this.rl.on('close', () => {
      this.closed = true;
    });
  }

  // Helper to prompt the user to answer a question.
  async ask(question) {
    if (this.closed) {
      // throw new Error('Input interface is closed.');
      throw new InputInterruptedError(
        'Input stream has closed.'
      );
    }
    try {
      return await this.rl.question(question);
    } catch (error) {
      // Ctrl+D or another end-of-input condition.
      if (error.code === 'ERR_USE_AFTER_CLOSE' || this.closed) {
        // throw new Error('Input stream has closed.');
        throw new InputInterruptedError(
          'Input stream has closed.'
        );
      }
      throw error;
    }
  }

  // Prompt the user to enter their name.
  async askName() {
    while (true) {
      const name = (await this.ask('Enter your name: ')).trim();
      // Ensure name isn't empty
      if (name.length > 0) {
        return name;
      }
      console.log('Please enter a valid name.');
    }
  }

  // Prompt the user to enter an action.
  async askAction() {
    while (true) {
      const answer = (
        await this.ask('\nChoose an action (H)it or (S)tand: ')
      ).trim().toUpperCase();

      if (['H', 'HIT'].includes(answer)) {
        return 'HIT';
      }

      if (['S', 'STAND'].includes(answer)) {
        return 'STAND';
      }

      console.log('Invalid selection. Please enter H or S.');
    }
  }

  // Prompt the user to replay the game.
  async askReplay() {
    while (true) {
      const answer = (
        await this.ask('\nWould you like to play another round? (Y/N): ')
      ).trim().toUpperCase();

      if (['Y', 'YES'].includes(answer)) {
        return true;
      }

      if (['N', 'NO'].includes(answer)) {
        return false;
      }

      console.log('Invalid selection. Please enter Y or N.');
    }
  }

  // Close the readline interface.
  close() {
    if (!this.closed) {
      this.closed = true;
      this.rl.close();
    }
  }
}

// export default Input;
// export { Input };
