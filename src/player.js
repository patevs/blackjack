// src/player.js

/**
 * Resources:
 *  https://www.w3schools.com/js/js_classes.asp
 *  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 */

// IMPORTS //

// https://github.com/sindresorhus/boxen
// const boxen = require('boxen');
import boxen from 'boxen';
// import stringWidth from 'string-width';

import { Hand } from './hand.js';

const ANSI = {
  red: '\x1b[31m',
  white: '\x1b[37m',
  reset: '\x1b[0m',
};

/*
// Usage:
//  console.log(sideBySide([boxA, boxB]));
function sideBySide(boxes, spacing = 3) {
  const splitBoxes = boxes.map(b => b.split("\n"));
  const maxLines = Math.max(...splitBoxes.map(b => b.length));
  // const spacer = ' '.repeat(spacing);

  // // Calculate the visual width of each box
  // const widths = splitBoxes.map(lines =>
  //   Math.max(...lines.map(line => line.length)) // stringWidth(line)
  // );
  // const output = [];
  // for (let i = 0; i < maxLines; i++) {
  //   const row = splitBoxes.map((lines, boxIndex) => {
  //     const line = lines[i] || '';
  //     const pad = ' '.repeat(widths[boxIndex] - line.length); // stringWidth(line)
  //     return line + pad;
  //   });
  //   output.push(row.join(spacer));
  // }
  // return output.join('\n');

  const padded = splitBoxes.map(lines => {
    const width = lines[0].length;
    while (lines.length < maxLines) lines.push(" ".repeat(width));
    return lines;
  });

  return Array.from({ length: maxLines })
    .map((_, i) => padded.map(b => b[i]).join(" ".repeat(spacing)))
    .join("\n");
}
*/

function drawCard(rank, suit) {
  const suits = {
    spades: "♠",
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣"
  };

  const s = suits[suit.toLowerCase()];
  if (!s) throw new Error("Unknown suit");

  const r = rank.toString();

  return `
┌─────────┐
│${r.padEnd(9)}│
│    ${s}    │
│${r.padStart(9)}│
└─────────┘
`;
}

function renderCardLines(rank, suit, hidden = false) {
  if (hidden) {
    return [
      '┌─────────┐',
      '│░░░░░░░░░│',
      '│░░░░░░░░░│',
      '│░░░░░░░░░│',
      '│░░░░░░░░░│',
      '│░░░░░░░░░│',
      '└─────────┘',
    ];
  }

  const isRed = suit === '♥' || suit === '♦';
  const color = isRed ? ANSI.red : ANSI.white;
  const reset = ANSI.reset;

  // Pad rank so '10' doesn't break the card's horizontal alignment
  const leftRank = rank.padEnd(2, ' ');
  const rightRank = rank.padStart(2, ' ');

  return [
    `${color}┌─────────┐${reset}`,
    `${color}│ ${leftRank}      │${reset}`,
    `${color}│         │${reset}`,
    `${color}│    ${suit}    │${reset}`,
    `${color}│         │${reset}`,
    `${color}│      ${rightRank} │${reset}`,
    `${color}└─────────┘${reset}`,
  ];
}

function drawHand(cards) {
  // Convert each card object into an array of 7 strings
  const cardBlocks = cards.map((c) =>
    renderCardLines(c.rank, c.suit, c.hidden)
  );

  // Print line-by-line across all cards simultaneously
  const cardHeight = cardBlocks[0].length;
  for (let row = 0; row < cardHeight; row++) {
    const line = cardBlocks.map((block) => block[row]).join('  ');
    console.log(line);
  }
}

// Example Usage
// const hand = [
//   { rank: 'A', suit: '♠' },
//   { rank: '10', suit: '♥' },
//   { rank: 'K', suit: '♦' },
//   { rank: '7', suit: '♣' },
//   { rank: '?', suit: '?', hidden: true },
// ];
// drawHand(hand);

// PLAYER CLASS //

// Player class.
// Represents the player and dealer.
// The Player class represents a participant in the game.
class Player {
  constructor(name) {
    // Player's display name
    this.name = name;
    this._hand = []; // new Hand();
    // Instance of Hand
    this.hand = new Hand();
    // Whether the player has finished their turn
    this.hasStood = false;
    // this._actions = [];
    // this._history = [];
  }
  // Functions
  addCardToHand(card) {
    this._hand.push(card);
  }
  getHand() {
    return this._hand;
  }
  scoreHand() {
    // const score = this._hand[0][2] + this._hand[1][2];
    // console.log(score);
    return this._hand[0][2] + this._hand[1][2];
  }
  printHand() {
    console.log("\n YOUR HAND : ");
    let card0 = this._hand[0][2] + " " + this._hand[0][0];
    let card1 = this._hand[1][2] + " " + this._hand[1][0];
    console.log(boxen(card0, {float: 'left', margin: 1}) + boxen(card1, {float: 'left', margin: 1}));
    // console.log("  ------   ------ ");
    // console.log(" | " + card0 + " | | " + card1 + " | ");
    // console.log("  ------   ------ ");
    console.log("\n You have : " + this.scoreHand() + "\n");

    /*
    // To display boxes horizontally:
    // 1. Generate each box as a string.
    // 2. Split each box into lines.
    // 3. Pad lines so both boxes have equal height.
    // 4. Concatenate corresponding lines with spacing.

    // Create two boxes
    // Tip: Use fixed widths (width: option) to ensure both boxes align cleanly.
    const boxA = boxen("Box A\nwith multiple lines", { padding: 1, borderStyle: "round", borderColor: 'cyan' });
    const boxB = boxen("Box B", { padding: 1, borderStyle: "double", borderColor: 'magenta' });

    // Split into lines
    const linesA = boxA.split("\n");
    const linesB = boxB.split("\n");

    // Normalize heights
    const maxLines = Math.max(linesA.length, linesB.length);
    const pad = (arr, len) => {
      while (arr.length < len) arr.push(" ".repeat(arr[0].length));
      return arr;
    };

    pad(linesA, maxLines);
    pad(linesB, maxLines);

    // Merge side by side
    const merged = linesA.map((line, i) => line + "   " + linesB[i]).join("\n");

    console.log(merged);

    // Example:
    console.log(drawCard("A", "spades"));
    console.log(drawCard("10", "hearts"));
    */
  }
  // Draw a card.
  hit(deck) {
    if (this.hasStood) {
      throw new Error('Player has already stood.');
    }
    if (this.isBust()) {
      throw new Error('Player has already busted.');
    }
    const card = deck.drawCard();
    this.hand.addCard(card);
    return card;
  }
  // Finish the player's turn
  stand() {
    this.hasStood = true;
  }
  // Returns the current hand score
  getScore() {
    return this.hand.calculateScore();
  }
  // Check for natural Blackjack
  hasBlackjack() {
    return this.hand.isBlackjack();
  }
  // Check whether score exceeds 21
  isBust() {
    return this.hand.isBust();
  }
  // Reset the player for a new round
  reset() {
    this.hand.clear();
    this.hasStood = false;
  }
}

// DEALER CLASS //

class Dealer extends Player {
  constructor(){
    super();
    this.isDealer = true;
  }
  scoreHand() {
    return this._hand[0][2]; // + this._hand[1][2];
  }
  printHand() {
    console.log(" DEALERS HAND : ");
    let card0 = this._hand[0][2] + " " + this._hand[0][0];
    console.log(boxen(card0, {float: 'left', margin: 1}));
    // console.log("  ------ ");
    // console.log(" | " + card0 + " | ");
    // console.log("  ------ ");
    console.log("\n Dealer has : " + this.scoreHand() + "\n");
  }
}

// EXPORTS //

// module.exports = {
//   Player,
//   Dealer
// };
// export default { Player, Dealer };
export { Player, Dealer };

// EOF //
