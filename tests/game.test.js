// tests/game.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Game, RESULTS } from '../src/game.js';

// Create a deterministic deck for testing.
function createMockDeck(cards) {
  let index = 0;

  return {
    shuffle() {
      return this;
    },

    drawCard() {
      if (index >= cards.length) {
        throw new Error('No more test cards.');
      }
      return cards[index++];
    },

    get remainingCards() {
      return cards.length - index;
    }
  };
}

// Helper to create card objects.
function card(rank, value, suit = 'HEARTS') {
  return { rank, value, suit };
}

// Helper to create a new game instance.
function createGame(cards, playerName = 'Test Player') {
  return new Game(
    playerName,
    () => createMockDeck([...cards])
  );
}

test('Game initialises correctly', () => {
  const game = new Game('Player');

  assert.equal(game.player.name, 'Player');
  assert.equal(game.dealer.name, 'Dealer');
  assert.equal(game.roundActive, false);

  assert.deepEqual(game.getScoreboard(), {
    totalRounds: 0,
    playerWins: 0,
    dealerWins: 0,
    draws: 0
  });
});

test('Game deals two cards to each participant', () => {
  const game = createGame([
    card('10', 10),
    card('7', 7),
    card('8', 8),
    card('6', 6)
  ]);

  game.startRound();

  assert.equal(game.player.hand.cards.length, 2);
  assert.equal(game.dealer.hand.cards.length, 2);
  assert.equal(game.deck.remainingCards, 0);
  assert.equal(game.roundActive, true);
});

test('Player wins with natural Blackjack', () => {
  const game = createGame([
    card('ACE', 11),
    card('10', 10),
    card('KING', 10),
    card('7', 7)
  ]);

  game.startRound();

  assert.equal(game.result, RESULTS.PLAYER_WIN);
  assert.equal(game.roundActive, false);
});

test('Dealer wins with natural Blackjack', () => {
  const game = createGame([
    card('10', 10),
    card('ACE', 11),
    card('7', 7),
    card('KING', 10)
  ]);

  game.startRound();

  assert.equal(game.result, RESULTS.DEALER_WIN);
});

test('Both participants get Blackjack resulting in a draw', () => {
  const game = createGame([
    card('ACE', 11),
    card('ACE', 11),
    card('KING', 10),
    card('QUEEN', 10)
  ]);

  game.startRound();

  assert.equal(game.result, RESULTS.DRAW);
});

test('Player can hit', () => {
  const game = createGame([
    card('10', 10),
    card('7', 7),
    card('5', 5),
    card('6', 6),
    card('2', 2)
  ]);

  game.startRound();

  const drawnCard = game.playerHit();

  assert.equal(drawnCard.rank, '2');
  assert.equal(game.player.hand.cards.length, 3);
  assert.equal(game.player.getScore(), 17);
});

test('Player bust results in dealer victory', () => {
  const game = createGame([
    card('10', 10),
    card('7', 7),
    card('8', 8),
    card('6', 6),
    card('5', 5)
  ]);

  game.startRound();

  game.playerHit();

  assert.equal(game.player.isBust(), true);
  assert.equal(game.result, RESULTS.DEALER_WIN);
  assert.equal(game.roundActive, false);
});

test('Player reaching 21 automatically ends their turn', () => {
  const game = createGame([
    card('10', 10),
    card('7', 7),
    card('5', 5),
    card('6', 6),
    card('6', 6),
    card('4', 4)
  ]);

  game.startRound();

  game.playerHit();

  assert.equal(game.player.getScore(), 21);
  assert.equal(game.player.hasStood, true);
  assert.equal(game.roundActive, false);
});

test('Player can stand and dealer completes their turn', () => {
  const game = createGame([
    card('10', 10), // Player
    card('7', 7),   // Dealer
    card('7', 7),   // Player
    card('6', 6),   // Dealer
    card('5', 5)    // Dealer wins
  ]);

  game.startRound();

  const result = game.playerStand();

  assert.equal(game.player.hasStood, true);
  assert.equal(game.dealer.getScore(), 18);
  assert.equal(result, RESULTS.DEALER_WIN);
});

test('Player wins when dealer busts', () => {
  const game = createGame([
    card('10', 10),
    card('10', 10),
    card('8', 8),
    card('6', 6),
    card('8', 8)
  ]);

  game.startRound();

  const result = game.playerStand();

  assert.equal(game.dealer.isBust(), true);
  assert.equal(result, RESULTS.PLAYER_WIN);
});

test('Equal scores result in a draw', () => {
  const game = createGame([
    card('10', 10),
    card('9', 9),
    card('8', 8),
    card('7', 7),
    card('2', 2)
  ]);

  game.startRound();

  const result = game.playerStand();

  assert.equal(result, RESULTS.DRAW);
});

test('Player wins with higher score', () => {
  const game = createGame([
    card('10', 10),
    card('8', 8),
    card('9', 9),
    card('7', 7),
    card('2', 2)
  ]);

  game.startRound();

  const result = game.playerStand();

  assert.equal(result, RESULTS.PLAYER_WIN);
});

test('Scoreboard tracks multiple rounds', () => {

  const decks = [
    // Round 1: Player natural Blackjack.
    [
      card('ACE', 11),
      card('10', 10),
      card('KING', 10),
      card('7', 7)
    ],
    // Round 2: Dealer natural Blackjack.
    [
      card('10', 10),
      card('ACE', 11),
      card('7', 7),
      card('KING', 10)
    ],
    // Round 3: Both natural Blackjack.
    [
      card('ACE', 11),
      card('ACE', 11),
      card('KING', 10),
      card('QUEEN', 10)
    ]
  ];

  const game = new Game(
    'Test Player',
    () => createMockDeck(decks.shift())
  );

  game.startRound();
  game.startRound();
  game.startRound();

  assert.deepEqual(game.getScoreboard(), {
    totalRounds: 3,
    playerWins: 1,
    dealerWins: 1,
    draws: 1
  });
});

test('Cannot start another round while one is active', () => {
  const game = createGame([
    card('10', 10),
    card('7', 7),
    card('8', 8),
    card('6', 6)
  ]);

  game.startRound();

  assert.throws(
    () => game.startRound(),
    /already in progress/
  );
});

test('Cannot perform player actions without an active round', () => {
  const game = new Game();

  assert.throws(
    () => game.playerHit(),
    /no active round/
  );

  assert.throws(
    () => game.playerStand(),
    /no active round/
  );
});

test('Scoreboard returns a copy', () => {
  const game = new Game();

  const scoreboard = game.getScoreboard();

  scoreboard.playerWins = 100;

  assert.equal(game.scoreboard.playerWins, 0);
});
