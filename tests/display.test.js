// tests/display.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Display } from '../src/display.js';

// Tests to verify that the presentation layer behaves correctly.
// These tests verify card formatting and that the dealer's
// hidden card isn't accidentally displayed.

// Instantiate the display with colours
// and screen clearing disabled.
const display = new Display({
  color: false,
  clearScreen: false
});

// Helper to capture console output.
function captureLogs(callback) {
  const output = [];
  const originalLog = console.log;

  console.log = (...args) => {
    output.push(args.join(' '));
  };

  try {
    callback();
  } finally {
    console.log = originalLog;
  }

  return output.join('\n');
}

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

// 'Dealer first card is hidden during an active round'
test('Display hides the dealer first card', () => {
  // const display = new Display();

  // const originalLog = console.log;
  // const output = [];
  // console.log = (...args) => output.push(args.join(' '));

  // try {
    const hand = {
      cards: [
        { rank: 'KING', value: 10, suit: 'HEARTS' },
        { rank: '7', value: 7, suit: 'SPADES' }
      ],
      calculateScore() {
        return 17;
      }
    };

    const output = captureLogs(() => {
      display.displayHand('Dealer', hand, true, 'dealer');
    });

    // assert.ok(output[0].includes('[??]'));
    assert.ok(output.includes('[??]'));
    // assert.ok(output[0].includes('[7♠]'));
    assert.ok(output.includes('[7♠]'));
    // assert.ok(!output[0].includes('[K♥]'));
    assert.ok(!output.includes('[K♥]'));
    // assert.ok(output[1].includes('7 (visible card)'));
    assert.ok(output.includes('Score: Hidden'));
    assert.ok(!output.includes('Score: 17'));

  // } finally {
  //   console.log = originalLog;
  // }
});

test('Display shows the complete hand when cards are revealed', () => {
  // const display = new Display();

  // const originalLog = console.log;
  // const output = [];
  // console.log = (...args) => output.push(args.join(' '));

  // try {
    const hand = {
      cards: [
        { rank: 'KING', value: 10, suit: 'HEARTS' },
        { rank: '7', value: 7, suit: 'SPADES' }
      ],
      calculateScore() {
        return 17;
      }
    };

    // display.displayHand('Dealer', hand, false, 'dealer');
    const output = captureLogs(() => {
      display.displayHand('Dealer', hand, false, 'dealer');
    });

    // assert.ok(output[0].includes('[K♥]'));
    assert.ok(output.includes('[K♥]'));
    // assert.ok(output[0].includes('[7♠]'));
    assert.ok(output.includes('[7♠]'));
    // assert.ok(output[1].includes('17'));
    assert.ok(output.includes('17'));

  // } finally {
  //   console.log = originalLog;
  // }
});

test('Scoreboard displays correct win percentages', () => {
  const scoreboard = {
    totalRounds: 4,
    playerWins: 2,
    dealerWins: 1,
    draws: 1
  };

  const output = captureLogs(() => {
    display.displayScoreboard(scoreboard, 'Player');
  });

  assert.ok(output.includes('Rounds played: 4'));
  assert.ok(output.includes('Player wins:   2 (50.0%)'));
  assert.ok(output.includes('Dealer wins:   1 (25.0%)'));
  assert.ok(output.includes('Draws:         1 (25.0%)'));
});
