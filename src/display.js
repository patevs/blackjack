// src/display.js

const SUITS = {
  HEARTS: '♥', // '❤️'
  DIAMONDS: '♦', // '♦️'
  CLUBS: '♣', // '♣️'
  SPADES: '♠' // '♠️'
};

// ANSI escape codes
const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

// Display class.
// Handles console output and card formatting.
//
// This module handles all presentation, including:
// - Welcome and exit messages.
// - Card formatting.
// - Player and dealer hands.
// - Hidden dealer cards.
// - Round results.
// - Scoreboard.
export class Display {

  constructor({
    // Enables or disables coloured output.
    color = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR,
    // Controls whether the terminal is cleared when the game starts.
    clearScreen = Boolean(process.stdout.isTTY)
  } = {}) {
    this.useColor = color;
    this.clearScreen = clearScreen;
  }

  // Helper to print a string with color.
  paint(value, color) {
    if (!this.useColor) {
      return String(value);
    }
    return `${color}${value}${COLORS.reset}`;
  }

  // Helper to print a separator.
  separator(character = '=', width = 44) {
    console.log(character.repeat(width));
  }

  // Helper to print a section with a title.
  section(title) {
    const width = 44;
    const padding = Math.max(
      0,
      Math.floor((width - title.length) / 2)
    );

    this.separator();
    console.log(`${' '.repeat(padding)}${title}`);
    this.separator();
  }

  // Prints a welcome message.
  welcome() {
    if (this.clearScreen) {
      console.clear();
    }

    this.section('WELCOME TO BLACKJACK');

    console.log('\nRules:');
    console.log('• Get as close to 21 as possible.');
    console.log('• Number cards count at face value.');
    console.log('• Face cards count as 10.');
    console.log('• Aces count as 1 or 11.');
    console.log('• Dealer stands on 17 or higher.');
    console.log('• Going over 21 means bust.\n');
  }

  // Helper to format a given card.
  formatCard(card) {
    const rank = card.rank === '10'
      ? '10'
      : card.rank.charAt(0);

    const suit = SUITS[card.suit] ?? '?';
    const formattedCard = `[${rank}${suit}]`;

    const isRed = ['HEARTS', 'DIAMONDS'].includes(card.suit);
    const color = isRed ? COLORS.red : COLORS.blue;

    // return `[${rank}${SUITS[card.suit]}]`;
    return this.paint(formattedCard, color);
  }

  // Print a given hand.
  displayHand(name, hand, hideFirstCard = false, role = 'player') {

    // Apply different colours to the dealer and player
    const labelColor = role === 'dealer'
      ? COLORS.cyan
      : COLORS.green;

    const cards = hand.cards.map((card, index) => {
      if (hideFirstCard && index === 0) {
        // return '[??]';
        return this.paint('[??]', COLORS.gray);
      }
      return this.formatCard(card);
    });

    console.log(this.paint(name.toUpperCase(), labelColor));
    console.log(cards.length > 0 ? cards.join(' ') : '(no cards)');

    // const visibleScore = hideFirstCard
    //   ? hand.cards[1].value
    //   : hand.calculateScore();
    // console.log(`${name}: ${cards.join(' ')}`);
    // console.log(
    //   `Score: ${hideFirstCard ? visibleScore + ' (visible card)' : visibleScore}`
    // );

    // The dealer's score is explicitly hidden while
    // the first card is concealed. This also avoids
    // accidentally revealing the dealer's total.
    if (hideFirstCard) {
      console.log('Score: Hidden');
    } else {
      console.log(`Score: ${hand.calculateScore()}`);
    }
  }

  // Print a given game.
  displayGame(game, hideDealerCard = true) {
    console.log(); // New line.
    this.section('GAME');

    // Display the dealers hand.
    this.displayHand(
      game.dealer.name,
      game.dealer.hand,
      hideDealerCard,
      'dealer'
    );

    console.log();

    // Display the players hand.
    this.displayHand(
      game.player.name,
      game.player.hand,
      false,
      'player'
    );

    // console.log('--------------------------------');
    this.separator('-');
    console.log();
  }

  // Print the result of a given game.
  displayResult(game) {
    console.log();
    this.section('ROUND RESULT');

    // Display the players hand.
    this.displayHand(
      game.player.name,
      game.player.hand,
      false,
      'player'
    );

    // Display the dealers hand.
    this.displayHand(
      game.dealer.name,
      game.dealer.hand,
      false,
      'dealer'
    );

    /*
    const messages = {
      PLAYER_WIN: 'Congratulations! You win!',
      DEALER_WIN: 'Dealer wins!',
      DRAW: "It's a draw!"
    };
    console.log(`\n${messages[game.result]}`);
    */

    let message;

    const playerBlackjack = game.player.hasBlackjack();
    const dealerBlackjack = game.dealer.hasBlackjack();

    if (playerBlackjack && dealerBlackjack) {
      message = 'Both have Blackjack! The round is a draw.';
    } else if (playerBlackjack) {
      message = 'Blackjack! Congratulations, you win!';
    } else if (dealerBlackjack) {
      message = 'Dealer has Blackjack. Dealer wins!';
    } else if (game.player.isBust()) {
      message = 'You bust! Dealer wins.';
    } else if (game.dealer.isBust()) {
      message = 'Dealer busts! You win.';
    } else {
      const messages = {
        PLAYER_WIN: 'Congratulations! You win!',
        DEALER_WIN: 'Dealer wins!',
        DRAW: "It's a draw!"
      };
      message = messages[game.result] ?? 'Round completed.';
    }

    const resultColor = {
      PLAYER_WIN: COLORS.green,
      DEALER_WIN: COLORS.red,
      DRAW: COLORS.yellow
    }[game.result] ?? COLORS.gray;

    console.log();
    console.log(this.paint(message, resultColor));
    console.log();

    this.separator();
  }

  // Print the scoreboard.
  displayScoreboard(scoreboard, playerName = 'Player') {

    const { totalRounds, playerWins, dealerWins, draws } = scoreboard;

    // Calculate win percentage.
    const percentage = (count) => {
      if (totalRounds === 0) {
        return '0.0%';
      }
      return `${((count / totalRounds) * 100).toFixed(1)}%`;
    };

    /*
    console.log('\n========== SCOREBOARD ==========');
    console.log(`Rounds played: ${scoreboard.totalRounds}`);
    console.log(`Player wins:   ${scoreboard.playerWins}`);
    console.log(`Dealer wins:   ${scoreboard.dealerWins}`);
    console.log(`Draws:         ${scoreboard.draws}`);
    console.log('================================');
    */

    console.log();
    this.section('SESSION SCOREBOARD');
    console.log(`Rounds played: ${totalRounds}`);
    console.log(
      // `${playerName} wins: ${playerWins} (${percentage(playerWins)})`
      `Player wins:   ${playerWins} (${percentage(playerWins)})`
    );
    console.log(
      `Dealer wins:   ${dealerWins} (${percentage(dealerWins)})`
    );
    console.log(
      `Draws:         ${draws} (${percentage(draws)})`
    );
    this.separator();
    console.log();
  }

  // Print a goodbye message.
  goodbye(name) {
    console.log();
    this.section('GAME OVER');

    console.log(`Thanks for playing, ${name}!`);
    console.log('Hope to see you again.\n'); // 'Goodbye!\n'
  }
}

// export default Display;
// export { Display };
