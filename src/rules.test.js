import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, visibleQuestions } from './rules.js';

const level = answers => evaluate(answers)?.level;

test('smelly cheeses are never tolerated, even on pizza', () => {
  assert.equal(level({ type: 'parmesan' }), 0);
  assert.equal(level({ type: 'blue', temperature: 'hot', situation: 'pizza' }), 0);
});

test('cold cheese is never tolerated, even mozzarella', () => {
  assert.equal(level({ temperature: 'cold' }), 0);
  assert.equal(level({ type: 'mozzarella', temperature: 'cold' }), 0);
});

test('hot mozzarella is liked anywhere, including a burger', () => {
  assert.equal(level({ type: 'mozzarella', temperature: 'hot' }), 2);
  assert.equal(level({ type: 'mozzarella', temperature: 'hot', situation: 'burger' }), 2);
});

test('pizza and exposed oven-baked cheese are liked', () => {
  assert.equal(level({ type: 'brie', temperature: 'hot', situation: 'pizza' }), 2);
  assert.equal(level({ type: 'mild', temperature: 'hot', situation: 'baked-exposed' }), 2);
});

test('burgers, toasties and bread-covered cheese are tolerated', () => {
  assert.equal(level({ type: 'mild', temperature: 'hot', situation: 'burger' }), 1);
  assert.equal(level({ type: 'brie', temperature: 'hot', situation: 'toastie' }), 1);
  assert.equal(level({ type: 'mild', temperature: 'hot', situation: 'covered' }), 1);
});

test('undecided until enough is known; uncovered cases have no level', () => {
  assert.equal(evaluate({}), null);
  assert.equal(evaluate({ type: 'mild', temperature: 'hot' }), null);
  assert.deepEqual(evaluate({ type: 'mild', temperature: 'hot', situation: 'other' }), { level: null, rule: null });
});

test('situation question only shows for hot cheese', () => {
  assert.equal(visibleQuestions({ temperature: 'cold' }).length, 2);
  assert.equal(visibleQuestions({ temperature: 'hot' }).length, 3);
});
