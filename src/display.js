// src/display.js

const SUITS = {
  HEARTS: '♥', // '❤️'
  DIAMONDS: '♦', // '♦️'
  CLUBS: '♣', // '♣️'
  SPADES: '♠' // '♠️'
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

  // Prints a welcome message.
  welcome() {
    console.clear();

    console.log('================================');
    console.log('       WELCOME TO BLACKJACK');
    console.log('================================\n');

    console.log('Rules:');
    console.log('- Get as close to 21 as possible.');
    console.log('- Face cards count as 10.');
    console.log('- Aces count as 1 or 11.');
    console.log('- Dealer stands on 17.');
    console.log('- Going over 21 means bust.\n');
  }

  // Helper to format a given card.
  formatCard(card) {
    const rank = card.rank === '10' ? '10' :
      card.rank.charAt(0);

    return `[${rank}${SUITS[card.suit]}]`;
  }

  // Print a given hand.
  displayHand(name, hand, hideFirstCard = false) {
    const cards = hand.cards.map((card, index) => {
      if (hideFirstCard && index === 0) {
        return '[??]';
      }

      return this.formatCard(card);
    });

    const visibleScore = hideFirstCard
      ? hand.cards[1].value
      : hand.calculateScore();

    console.log(`${name}: ${cards.join(' ')}`);

    console.log(
      `Score: ${hideFirstCard ? visibleScore + ' (visible card)' : visibleScore}`
    );
  }

  // Print a given game.
  displayGame(game, hideDealerCard = true) {
    console.log('\n--------------------------------');
    console.log('             GAME');
    console.log('--------------------------------');

    this.displayHand(
      game.dealer.name,
      game.dealer.hand,
      hideDealerCard
    );

    console.log();

    this.displayHand(
      game.player.name,
      game.player.hand
    );

    console.log('--------------------------------');
  }

  // Print the result of a given game.
  displayResult(game) {
    console.log('\n================================');
    console.log('           ROUND RESULT');
    console.log('================================');

    this.displayHand(
      game.player.name,
      game.player.hand
    );

    this.displayHand(
      game.dealer.name,
      game.dealer.hand
    );

    const messages = {
      PLAYER_WIN: 'Congratulations! You win!',
      DEALER_WIN: 'Dealer wins!',
      DRAW: "It's a draw!"
    };

    console.log(`\n${messages[game.result]}`);
    console.log('================================');
  }

  // Print the scoreboard.
  displayScoreboard(scoreboard) {
    console.log('\n========== SCOREBOARD ==========');
    console.log(`Rounds played: ${scoreboard.totalRounds}`);
    console.log(`Player wins:   ${scoreboard.playerWins}`);
    console.log(`Dealer wins:   ${scoreboard.dealerWins}`);
    console.log(`Draws:         ${scoreboard.draws}`);
    console.log('================================');
  }

  // Print a goodbye message.
  goodbye(name) {
    console.log(`\nThanks for playing, ${name}!`);
    console.log('Goodbye!\n');
  }
}

// export default Display;
// export { Display };
