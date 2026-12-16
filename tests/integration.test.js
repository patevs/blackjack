// tests/integration.test.js

// Integration tests to verify how the existing classes
// work together through the Game class, rather than
// testing individual methods in isolation.

// We'll use deterministic mock decks so every test receives
// exactly the cards it needs. This makes the tests repeatable
// and avoids relying on random shuffles.

import test from 'node:test';
import assert from 'node:assert/strict';

import { Game, RESULTS } from '../src/game.js';

// Creates a deterministic deck that returns cards
// in the exact order supplied to the helper.
function createMockDeck(cardsToDraw) {
  return {
    // The `Deck.drawCard()` implementation uses `pop()`,
    // which removes the last item in the array.
    // The helper reverses the supplied cards so
    // they are drawn in the order we specify.
    cards: [...cardsToDraw].reverse(),

    // The mock `shuffle()` deliberately does nothing,
    // ensuring that the cards stay in the intended order.
    shuffle() {
      return this;
    },

    drawCard() {
      if (this.cards.length === 0) {
        throw new Error('Mock deck is empty.');
      }
      return this.cards.pop();
    },

    get remainingCards() {
      return this.cards.length;
    }
  };
}

// Creates a card using the same structure as Deck.
function card(rank, suit = 'HEARTS') {
  const value = {
    ACE: 11,
    JACK: 10,
    QUEEN: 10,
    KING: 10
  }[rank] ?? Number(rank);

  return { rank, suit, value };
}

// Test a player win.
// This verifies:
// 1. The game deals the correct cards to both players.
// 2. The player can stand.
// 3. The dealer draws until reaching 17.
// 4. The game determines the correct winner.
// 5. The scoreboard records the result.
test('Player wins when their score is higher', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('8'),  // Dealer
    card('9'),  // Player
    card('7'),  // Dealer
    card('2')   // Dealer draws to 17
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();

  assert.equal(game.player.getScore(), 19);
  assert.equal(game.dealer.getScore(), 15);

  game.playerStand();

  assert.equal(game.result, RESULTS.PLAYER_WIN);
  assert.equal(game.roundActive, false);

  assert.deepEqual(game.getScoreboard(), {
    totalRounds: 1,
    playerWins: 1,
    dealerWins: 0,
    draws: 0
  });
});

// Test a dealer win.
test('Dealer wins when their score is higher', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('10'), // Dealer
    card('7'),  // Player
    card('9')   // Dealer
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();
  game.playerStand();

  assert.equal(game.player.getScore(), 17);
  assert.equal(game.dealer.getScore(), 19);
  assert.equal(game.result, RESULTS.DEALER_WIN);

  assert.equal(game.getScoreboard().dealerWins, 1);
});

// Test a draw.
// This confirms that equal scores correctly
// produce a draw rather than a win for either side.
test('Round ends in a draw when both scores are equal', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('9'),  // Dealer
    card('8'),  // Player
    card('9')   // Dealer
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();
  game.playerStand();

  assert.equal(game.player.getScore(), 18);
  assert.equal(game.dealer.getScore(), 18);
  assert.equal(game.result, RESULTS.DRAW);

  assert.equal(game.getScoreboard().draws, 1);
});

// Test a player bust
// This checks that the game ends
// immediately when the player exceeds 21.
test('Player loses when they bust after hitting', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('8'),  // Dealer
    card('8'),  // Player
    card('7'),  // Dealer
    card('5')   // Player hits and busts
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();

  const drawnCard = game.playerHit();

  assert.equal(drawnCard.rank, '5');
  assert.equal(game.player.getScore(), 23);
  assert.equal(game.player.isBust(), true);

  assert.equal(game.result, RESULTS.DEALER_WIN);
  assert.equal(game.roundActive, false);
  assert.equal(game.getScoreboard().dealerWins, 1);
});

// Test the dealer drawing cards

test('Dealer draws until reaching at least 17', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('8'),  // Dealer
    card('8'),  // Player
    card('5'),  // Dealer
    card('4')   // Dealer draws to 17
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();
  game.playerStand();

  assert.equal(game.dealer.getScore(), 17);
  assert.equal(game.dealer.hand.cards.length, 3);
  assert.equal(game.result, RESULTS.PLAYER_WIN);
});

// Test a dealer bust
// This verifies that the dealer loses when their score
// exceeds 21, even though the player has already stood.

test('Player wins when the dealer busts', () => {
  const deck = createMockDeck([
    card('10'), // Player
    card('10'), // Dealer
    card('8'),  // Player
    card('6'),  // Dealer
    card('8')   // Dealer draws and busts
  ]);

  const game = new Game('Test Player', () => deck);

  game.startRound();
  game.playerStand();

  assert.equal(game.player.getScore(), 18);
  assert.equal(game.dealer.getScore(), 24);
  assert.equal(game.dealer.isBust(), true);

  assert.equal(game.result, RESULTS.PLAYER_WIN);
  assert.equal(game.getScoreboard().playerWins, 1);
});


// Test multiple rounds and scoreboard persistence
// This verifies:
// - A fresh deck is created for each round.
// - Previous hands are cleared when a new round starts.
// - The scoreboard retains results from earlier rounds.

test('Scoreboard persists across multiple rounds', () => {
  const decks = [
    // Round 1: Player wins (19 against 17)
    createMockDeck([
      card('10'),
      card('8'),
      card('9'),
      card('7'),
      card('2')
    ]),

    // Round 2: Dealer wins (19 against 17)
    createMockDeck([
      card('10'),
      card('10'),
      card('7'),
      card('9')
    ])
  ];

  const game = new Game(
    'Test Player',
    () => decks.shift()
  );

  // First round
  game.startRound();
  game.playerStand();

  assert.equal(game.result, RESULTS.PLAYER_WIN);

  // Second round
  game.startRound();
  game.playerStand();

  assert.equal(game.result, RESULTS.DEALER_WIN);

  assert.deepEqual(game.getScoreboard(), {
    totalRounds: 2,
    playerWins: 1,
    dealerWins: 1,
    draws: 0
  });
});
