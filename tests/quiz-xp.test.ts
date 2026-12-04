/**
 * Quiz XP.
 *
 * A quiz pays XP towards the level, but only on its first play: a replay,
 * with the answers already known, is practice. Quiz XP never touches the
 * total score, which the board compares.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  MAX_QUIZ_XP,
  applyQuizCompletion,
  createInitialState,
  levelProgress,
  migrateState,
  quizPlayed,
  quizXp,
  quizXpGain,
  totalXp,
} from '../src/lib/game-state.ts';

describe('quiz XP', () => {
  test('the first play pays its score as XP, never as total score', () => {
    const state = applyQuizCompletion(createInitialState(), 'famous-firsts', 600);
    assert.equal(state.quizScores['famous-firsts'], 600);
    assert.equal(state.totalScore, 0);
    assert.equal(totalXp(state), 600);
  });

  test('a replay is practice and pays nothing, even with a better score', () => {
    const state = applyQuizCompletion(createInitialState(), 'famous-firsts', 600);
    assert.equal(quizXpGain(state, 'famous-firsts', 1000), 0);
    const again = applyQuizCompletion(state, 'famous-firsts', 1000);
    assert.equal(again, state, 'a replay changes nothing');
    assert.equal(quizXp(again.quizScores), 600);
  });

  test('a first play of 0 still counts as played', () => {
    const state = applyQuizCompletion(createInitialState(), 'famous-firsts', 0);
    assert.ok(quizPlayed(state, 'famous-firsts'));
    assert.ok(!quizPlayed(state, 'record-breakers'));
    assert.equal(quizXpGain(state, 'famous-firsts', 800), 0);
  });

  test('each quiz pays on its own, up to 1,000', () => {
    let state = applyQuizCompletion(createInitialState(), 'famous-firsts', 1000);
    state = applyQuizCompletion(state, 'record-breakers', 5000);
    assert.equal(state.quizScores['record-breakers'], MAX_QUIZ_XP);
    assert.equal(quizXp(state.quizScores), 2000);
  });

  test('quiz XP raises the level', () => {
    let state = createInitialState();
    for (const slug of ['a', 'b']) state = applyQuizCompletion(state, slug, 1000);
    assert.equal(state.level, levelProgress(2000).level);
    assert.ok(state.level > 1);
  });

  test('only a perfect first play unlocks Quiz Master', () => {
    const almost = applyQuizCompletion(createInitialState(), 'famous-firsts', 900);
    assert.ok(!almost.achievements.some((a) => a.id === 'quiz_perfect'));
    const replay = applyQuizCompletion(almost, 'famous-firsts', 1000);
    assert.ok(!replay.achievements.some((a) => a.id === 'quiz_perfect'));
    const perfect = applyQuizCompletion(almost, 'record-breakers', 1000);
    assert.ok(perfect.achievements.some((a) => a.id === 'quiz_perfect'));
  });

  test('saved quiz scores survive a reload and broken ones are dropped', () => {
    const migrated = migrateState({
      totalScore: 0,
      quizScores: { good: 700, huge: 99_999, zero: 0, bad: 'x', negative: -5 },
    });
    assert.deepEqual(migrated.quizScores, { good: 700, huge: MAX_QUIZ_XP, zero: 0 });
    assert.equal(migrated.level, levelProgress(1700).level);
    assert.deepEqual(migrateState({}).quizScores, {});
  });
});
