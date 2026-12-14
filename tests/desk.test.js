// tests/deck.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Deck } from '../src/deck.js';

test('Deck contains exactly 52 cards', () => {
  const deck = new Deck();

  assert.equal(deck.remainingCards, 52);
});

test('Deck contains four suits with 13 cards each', () => {
  const deck = new Deck();

  const suits = ['HEARTS', 'DIAMONDS', 'CLUBS', 'SPADES'];

  for (const suit of suits) {
    const cards = deck.cards.filter(
      card => card.suit === suit
    );

    assert.equal(cards.length, 13);
  }
});

test('Deck contains unique cards', () => {
  const deck = new Deck();

  const uniqueCards = new Set(
    deck.cards.map(card => `${card.suit}-${card.rank}`)
  );

  assert.equal(uniqueCards.size, 52);
});

test('Card values are assigned correctly', () => {
  const deck = new Deck();

  const ace = deck.cards.find(card => card.rank === 'ACE');
  const king = deck.cards.find(card => card.rank === 'KING');
  const ten = deck.cards.find(
    card => card.rank === '10'
  );

  assert.equal(ace.value, 11);
  assert.equal(king.value, 10);
  assert.equal(ten.value, 10);
});

test('Drawing a card removes it from the deck', () => {
  const deck = new Deck();

  const card = deck.drawCard();

  assert.ok(card);
  assert.equal(deck.remainingCards, 51);
});

test('Drawing from an empty deck throws an error', () => {
  const deck = new Deck();

  deck.cards = [];

  assert.throws(
    () => deck.drawCard(),
    /empty deck/
  );
});

test('Shuffle preserves all 52 cards', () => {
  const deck = new Deck();

  const originalCards = deck.cards.map(
    card => `${card.suit}-${card.rank}`
  );

  deck.shuffle();

  const shuffledCards = deck.cards.map(
    card => `${card.suit}-${card.rank}`
  );

  assert.equal(shuffledCards.length, 52);

  assert.deepEqual(
    [...shuffledCards].sort(),
    [...originalCards].sort()
  );
});

test('Shuffle uses the supplied random number generator', () => {
  const deck = new Deck(() => 0);

  deck.shuffle();

  // assert.equal(deck.cards[0].rank, '2');
  assert.deepEqual(deck.cards[0], {
    suit: 'HEARTS',
    rank: '3',
    value: 3
  });

  // assert.equal(deck.cards[51].rank, 'ACE');
  assert.deepEqual(deck.cards[51], {
    suit: 'HEARTS',
    rank: '2',
    value: 2
  });
});
