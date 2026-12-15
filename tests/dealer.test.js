// tests/dealer.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { Dealer } from '../src/dealer.js';

// Helper function to create a mock deck
// rather than relying on random card draws.
function createMockDeck(cards) {
  let index = 0;
  return {
    drawCard() {
      if (index >= cards.length) {
        throw new Error('No more test cards.');
      }
      return cards[index++];
    }
  };
}

test('Dealer inherits Player functionality', () => {
  const dealer = new Dealer();

  assert.equal(dealer.name, 'Dealer');
  assert.equal(dealer.hand.cards.length, 0);
  assert.equal(dealer.hasStood, false);
});

test('Dealer hits when score is below 17', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: '10', value: 10 });
  dealer.hand.addCard({ rank: '5', value: 5 });

  const deck = createMockDeck([
      { rank: '2', value: 2 }
  ]);

  dealer.playTurn(deck);

  assert.equal(dealer.getScore(), 17);
  assert.equal(dealer.hasStood, true);
});

test('Dealer stands when score is 17', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: '10', value: 10 });
  dealer.hand.addCard({ rank: '7', value: 7 });

  const deck = createMockDeck([]);

  dealer.playTurn(deck);

  assert.equal(dealer.getScore(), 17);
  assert.equal(dealer.hasStood, true);
});

test('Dealer continues hitting until score reaches 17', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: '5', value: 5 });
  dealer.hand.addCard({ rank: '4', value: 4 });

  const deck = createMockDeck([
    { rank: '3', value: 3 },
    { rank: '6', value: 6 }
  ]);

  dealer.playTurn(deck);

  assert.equal(dealer.getScore(), 18);
  assert.equal(dealer.hasStood, true);
});

test('Dealer busts when score exceeds 21', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: '10', value: 10 });
  dealer.hand.addCard({ rank: '6', value: 6 });

  const deck = createMockDeck([
    { rank: '8', value: 8 }
  ]);

  dealer.playTurn(deck);

  assert.equal(dealer.getScore(), 24);
  assert.equal(dealer.isBust(), true);
});

test('Dealer stands on soft 17', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: 'ACE', value: 11 });
  dealer.hand.addCard({ rank: '6', value: 6 });

  const deck = createMockDeck([]);

  dealer.playTurn(deck);

  assert.equal(dealer.getScore(), 17);
  assert.equal(dealer.hasStood, true);
});

test('Dealer can be reset for another round', () => {
  const dealer = new Dealer();

  dealer.hand.addCard({ rank: 'KING', value: 10 });
  dealer.stand();

  dealer.reset();

  assert.equal(dealer.hand.cards.length, 0);
  assert.equal(dealer.hasStood, false);
});
