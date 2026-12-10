import test from 'node:test';
import assert from 'node:assert/strict';
import {
  goalProgress,
  loadSavedGoal,
  loadSavedText,
  parseGoalInput,
  saveGoal,
  saveText,
  clearSavedText,
  type TextStore,
} from './goals.ts';

/** In-memory stand-in for localStorage. */
function memoryStore(entries: Record<string, string> = {}): TextStore {
  const map = new Map(Object.entries(entries));
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test('goal progress math', () => {
  assert.deepEqual(goalProgress(0, 500), {
    words: 0,
    goal: 500,
    percent: 0,
    remaining: 500,
    reached: false,
  });
  assert.deepEqual(goalProgress(250, 500), {
    words: 250,
    goal: 500,
    percent: 50,
    remaining: 250,
    reached: false,
  });
  // 1/3 rounds down to a whole percent.
  assert.deepEqual(goalProgress(1, 3), {
    words: 1,
    goal: 3,
    percent: 33,
    remaining: 2,
    reached: false,
  });
  // Over the goal: capped at 100%, nothing remaining, reached.
  assert.deepEqual(goalProgress(600, 500), {
    words: 600,
    goal: 500,
    percent: 100,
    remaining: 0,
    reached: true,
  });
  assert.deepEqual(goalProgress(500, 500), {
    words: 500,
    goal: 500,
    percent: 100,
    remaining: 0,
    reached: true,
  });
});

test('goal progress rejects invalid goals', () => {
  assert.equal(goalProgress(10, 0), null);
  assert.equal(goalProgress(10, -5), null);
  assert.equal(goalProgress(10, Number.NaN), null);
  assert.equal(goalProgress(-1, 100), null);
});

test('goal input parsing', () => {
  assert.equal(parseGoalInput('500'), 500);
  assert.equal(parseGoalInput(' 1000 '), 1000);
  assert.equal(parseGoalInput('1000000'), 1000000);
  assert.equal(parseGoalInput(''), null);
  assert.equal(parseGoalInput('0'), null);
  assert.equal(parseGoalInput('-5'), null);
  assert.equal(parseGoalInput('1.5'), null);
  assert.equal(parseGoalInput('abc'), null);
  assert.equal(parseGoalInput('1000001'), null);
  assert.equal(parseGoalInput('500 words'), null);
});

test('saved text round-trips through storage', () => {
  const store = memoryStore();
  assert.equal(loadSavedText(store), '');
  saveText(store, 'hello world');
  assert.equal(loadSavedText(store), 'hello world');
  // Saving empty text clears the saved copy.
  saveText(store, '');
  assert.equal(loadSavedText(store), '');
  // Clear deletes it too.
  saveText(store, 'draft');
  clearSavedText(store);
  assert.equal(loadSavedText(store), '');
});

test('saved goal round-trips through storage', () => {
  const store = memoryStore();
  assert.equal(loadSavedGoal(store), null);
  saveGoal(store, 750);
  assert.equal(loadSavedGoal(store), 750);
  saveGoal(store, null);
  assert.equal(loadSavedGoal(store), null);
  // A corrupt or out-of-range saved value is treated as no goal.
  const bad = memoryStore({ 'jwc:word-goal-v1': 'not-a-number' });
  assert.equal(loadSavedGoal(bad), null);
  const huge = memoryStore({ 'jwc:word-goal-v1': '99999999' });
  assert.equal(loadSavedGoal(huge), null);
});

test('storage helpers survive a throwing store', () => {
  const throwing: TextStore = {
    getItem: () => {
      throw new Error('denied');
    },
    setItem: () => {
      throw new Error('denied');
    },
    removeItem: () => {
      throw new Error('denied');
    },
  };
  assert.equal(loadSavedText(throwing), '');
  assert.equal(loadSavedGoal(throwing), null);
  // Must not throw.
  saveText(throwing, 'x');
  saveGoal(throwing, 5);
  clearSavedText(throwing);
  assert.equal(loadSavedText(null), '');
  assert.equal(loadSavedGoal(undefined), null);
});
