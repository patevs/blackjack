// tests/player.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Player } from '../src/player.js';
import { Deck } from '../src/deck.js';

test('Player initialises with an empty hand', () => {
  const player = new Player('Player');

  assert.equal(player.name, 'Player');
  assert.equal(player.hand.cards.length, 0);
  assert.equal(player.hasStood, false);
});

test('Player can draw a card', () => {
  const player = new Player('Player');
  const deck = new Deck();

  const card = player.hit(deck);

  assert.ok(card);
  assert.equal(player.hand.cards.length, 1);
  assert.equal(deck.remainingCards, 51);
});

test('Player can stand', () => {
  const player = new Player('Player');

  player.stand();

  assert.equal(player.hasStood, true);
});

test('Player cannot hit after standing', () => {
  const player = new Player('Player');
  const deck = new Deck();

  player.stand();

  assert.throws(
    () => player.hit(deck),
    /already stood/
  );
});

test('Player score delegates to Hand', () => {
  const player = new Player('Player');

  player.hand.addCard({ rank: 'KING', value: 10 });
  player.hand.addCard({ rank: '7', value: 7 });

  assert.equal(player.getScore(), 17);
});

test('Player detects Blackjack', () => {
  const player = new Player('Player');

  player.hand.addCard({ rank: 'ACE', value: 11 });
  player.hand.addCard({ rank: 'KING', value: 10 });

  assert.equal(player.hasBlackjack(), true);
});

test('Player detects bust', () => {
  const player = new Player('Player');

  player.hand.addCard({ rank: 'KING', value: 10 });
  player.hand.addCard({ rank: 'QUEEN', value: 10 });
  player.hand.addCard({ rank: '5', value: 5 });

  assert.equal(player.isBust(), true);
});

test('Player can be reset for another round', () => {
  const player = new Player('Player');
  const deck = new Deck();

  player.hit(deck);
  player.stand();

  player.reset();

  assert.equal(player.hand.cards.length, 0);
  assert.equal(player.hasStood, false);
});
