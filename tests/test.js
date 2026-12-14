// tests/test.js

// import test from 'node:test';

// var assert = require('assert');
import assert from 'node:assert/strict'; // ESM
// const assert = require('node:assert/strict'); // CJS

import { describe, it } from 'node:test';
// const { describe, it } = require('node:test');

// https://github.com/avajs/ava
import test from 'ava';
// const {default: test} = require('ava'); // CJS

// import blackjack from '../index.js';

// Deck of Cards
// const doc = require('../src/deck');
import * as doc from '../src/deck.js';
// import randomizedDeck from '../src/deck.js';

// import { Hand } from '../src/hand.js';

// Example test case:
// test('foo', t => {
// 	t.pass();
// });

// Example asynchronous test case:
// test('bar', async t => {
// 	const bar = Promise.resolve('bar');
// 	t.is(await bar, 'bar');
// });

/*
test('test title', t => {
	t.throws(() => {
		blackjack(123);
	}, {
		instanceOf: TypeError,
		message: 'Expected a string, got number'
	});

	t.is(blackjack('unicorns'), 'unicorns & rainbows');
});
*/

/*
test('Ace should count as 1 when hand exceeds 21', () => {
  const hand = new Hand();

  hand.addCard({ rank: 'ACE', value: 11 });
  hand.addCard({ rank: 'KING', value: 10 });
  hand.addCard({ rank: '5', value: 5 });

  assert.equal(hand.calculateScore(), 16);
});
*/

test('deck has 52 cards', t => {
  var deck = doc.randomizedDeck();
  t.is(deck.length, 52);
  // t.pass();
});

describe('Smokescreen test suite', () => {
  it('should pass', () => {
    assert.strictEqual(1, 1);
  });
});

describe('Array', function() {
  describe('#indexOf()', function() {
    it('should return -1 when the value is not present', function() {
      assert.equal([1,2,3].indexOf(4), -1);
    });
  });
});

// EOF //
