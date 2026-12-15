// tests/hand.test.js


import test from 'node:test';
import assert from 'node:assert/strict';

import { Hand } from '../src/hand.js';

test('New hand starts empty', () => {
  const hand = new Hand();

  assert.equal(hand.cards.length, 0);
  assert.equal(hand.calculateScore(), 0);
});

test('Adding cards increases hand size', () => {
  const hand = new Hand();

  hand.addCard({ rank: '10', value: 10 });
  hand.addCard({ rank: '5', value: 5 });

  assert.equal(hand.cards.length, 2);
});

test('Number cards calculate correctly', () => {
  const hand = new Hand();

  hand.addCard({ rank: '7', value: 7 });
  hand.addCard({ rank: '8', value: 8 });

  assert.equal(hand.calculateScore(), 15);
});

test('Face cards count as 10', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'KING', value: 10 });
  hand.addCard({ rank: 'QUEEN', value: 10 });

  assert.equal(hand.calculateScore(), 20);
});

test('Ace counts as 11 when possible', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: '8', value: 8 });

  assert.equal(hand.calculateScore(), 19);
});

test('Ace counts as 1 when necessary', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: 'KING', value: 10 });
  hand.addCard({ rank: '5', value: 5 });

  assert.equal(hand.calculateScore(), 16);
});

test('Multiple Aces are calculated correctly', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: '9', value: 9 });

  assert.equal(hand.calculateScore(), 21);
});

test('Blackjack requires exactly two cards totalling 21', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: 'KING', value: 10 });

  assert.equal(hand.isBlackjack(), true);
});

test('Three cards totalling 21 are not Blackjack', () => {
  const hand = new Hand();

  hand.addCard({ rank: '7', value: 7 });
  hand.addCard({ rank: '7', value: 7 });
  hand.addCard({ rank: '7', value: 7 });

  assert.equal(hand.calculateScore(), 21);
  assert.equal(hand.isBlackjack(), false);
});

test('Hand detects bust', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'KING', value: 10 });
  hand.addCard({ rank: 'QUEEN', value: 10 });
  hand.addCard({ rank: '5', value: 5 });

  assert.equal(hand.isBust(), true);
});

test('Hand can be cleared', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.clear();

  assert.equal(hand.cards.length, 0);
  assert.equal(hand.calculateScore(), 0);
});
