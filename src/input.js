// src/input.js

import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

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
  }

  // Helper to prompt the user to answer a question.
  async ask(question) {
    return this.rl.question(question);
  }

  // Prompt the user to enter their name.
  async askName() {
    let name;

    while (!name) {
      name = (await this.ask('Enter your name: ')).trim();
      if (!name) {
        console.log('Please enter a valid name.');
      }
    }

    return name;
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
    this.rl.close();
  }
}

// export default Input;
// export { Input };
