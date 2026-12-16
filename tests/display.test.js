// tests/display.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Display } from '../src/display.js';

// Tests to verify that the presentation layer behaves correctly.
// These tests verify card formatting and that the dealer's
// hidden card isn't accidentally displayed.

test('Display formats number cards correctly', () => {
  const display = new Display();

  assert.equal(
    display.formatCard({
      rank: '10',
      suit: 'HEARTS'
    }),
    '[10♥]'
  );
});

test('Display formats face cards correctly', () => {
  const display = new Display();

  assert.equal(
    display.formatCard({
      rank: 'KING',
      suit: 'SPADES'
    }),
    '[K♠]'
  );

  assert.equal(
    display.formatCard({
      rank: 'QUEEN',
      suit: 'DIAMONDS'
    }),
    '[Q♦]'
  );

  assert.equal(
    display.formatCard({
      rank: 'JACK',
      suit: 'CLUBS'
    }),
    '[J♣]'
  );
});

test('Display formats Aces correctly', () => {
  const display = new Display();

  assert.equal(
    display.formatCard({
      rank: 'ACE',
      suit: 'HEARTS'
    }),
    '[A♥]'
  );
});

test('Display hides the dealer first card', () => {
  const display = new Display();

  const originalLog = console.log;
  const output = [];

  console.log = (...args) => output.push(args.join(' '));

  try {
    const hand = {
      cards: [
        { rank: 'KING', value: 10, suit: 'HEARTS' },
        { rank: '7', value: 7, suit: 'SPADES' }
      ],
      calculateScore() {
        return 17;
      }
    };

    display.displayHand('Dealer', hand, true);

    assert.ok(output[0].includes('[??]'));
    assert.ok(output[0].includes('[7♠]'));
    assert.ok(!output[0].includes('[K♥]'));

    assert.ok(output[1].includes('7 (visible card)'));

  } finally {
    console.log = originalLog;
  }
});

test('Display shows the complete hand when cards are revealed', () => {
  const display = new Display();

  const originalLog = console.log;
  const output = [];

  console.log = (...args) => output.push(args.join(' '));

  try {
    const hand = {
      cards: [
        { rank: 'KING', value: 10, suit: 'HEARTS' },
        { rank: '7', value: 7, suit: 'SPADES' }
      ],
      calculateScore() {
        return 17;
      }
    };

    display.displayHand('Dealer', hand, false);

    assert.ok(output[0].includes('[K♥]'));
    assert.ok(output[0].includes('[7♠]'));
    assert.ok(output[1].includes('17'));

  } finally {
    console.log = originalLog;
  }
});
