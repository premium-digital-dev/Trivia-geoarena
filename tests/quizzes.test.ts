/**
 * The sports trivia quizzes.
 *
 * Every quiz has to be playable to 1,000 points, every answer has to point at
 * a real option, and every question has to show a real, credited photo.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  QUIZ_CATALOG,
  QUIZ_CATEGORIES,
  LIFELINES,
  POINTS_PER_QUESTION,
  QUESTION_SECONDS,
  fiftyFiftyHidden,
  questionPoints,
  getQuizInfo,
  loadQuiz,
  quizImage,
  quizScore,
  quizVerdict,
} from '../src/lib/quizzes.ts';

// Every quiz with its questions, loaded the way the quiz page loads them.
const QUIZZES = (await Promise.all(QUIZ_CATALOG.map((info) => loadQuiz(info.slug)))).map(
  (quiz, index) => {
    assert.ok(quiz, `${QUIZ_CATALOG[index].slug} did not load`);
    return quiz;
  },
);

describe('quizzes', () => {
  test('every quiz has ten questions worth 1,000 points in total', () => {
    assert.ok(QUIZZES.length >= 3);
    for (const quiz of QUIZZES) {
      assert.equal(quiz.questions.length, 10, `${quiz.slug} needs ten questions`);
      assert.equal(quiz.questions.length * POINTS_PER_QUESTION, 1000);
    }
  });

  test('slugs and question ids are unique', () => {
    const slugs = QUIZZES.map((quiz) => quiz.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    const ids = QUIZZES.flatMap((quiz) => quiz.questions.map((q) => q.id));
    assert.equal(new Set(ids).size, ids.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
  });

  test('every question has four distinct options and a valid answer', () => {
    for (const quiz of QUIZZES) {
      for (const q of quiz.questions) {
        assert.equal(q.options.length, 4, q.id);
        assert.equal(new Set(q.options).size, 4, `${q.id} repeats an option`);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
        assert.ok(q.question.trim().endsWith('?'), `${q.id} should be a question`);
        assert.ok(q.explanation.length > 30, `${q.id} needs a real explanation`);
      }
    }
  });

  test('a quiz never shows the same photo twice', () => {
    for (const quiz of QUIZZES) {
      // Two ids can point at the same Commons file, so compare the pictures.
      const urls = quiz.questions.map((q) => quizImage(q.imageId)?.url ?? q.imageId);
      const repeated = urls.filter((url, index) => urls.indexOf(url) !== index);
      assert.deepEqual(repeated, [], `${quiz.slug} repeats a photo`);
    }
  });

  test('every quiz belongs to a known category', () => {
    for (const quiz of QUIZZES) {
      assert.ok(QUIZ_CATEGORIES.includes(quiz.category), `${quiz.slug}: ${quiz.category}`);
    }
  });

  test('the right answer is not always in the same slot', () => {
    for (const quiz of QUIZZES) {
      const slots = new Set(quiz.questions.map((q) => q.answer));
      assert.ok(slots.size >= 3, `${quiz.slug} puts the answer in too few slots`);
    }
  });

  test('every question and cover shows a real, credited photo', () => {
    for (const quiz of QUIZZES) {
      for (const id of [quiz.coverImageId, ...quiz.questions.map((q) => q.imageId)]) {
        const image = quizImage(id);
        assert.ok(image, `${quiz.slug}: no photo for ${id}`);
        assert.ok(image.credit, `${quiz.slug}: ${id} has no credit`);
        assert.ok(!image.illustrative, `${quiz.slug}: ${id} is only an illustrative stock photo`);
      }
    }
  });

  // A photo of the Superdome next to an option that says "Caesars Superdome"
  // answers the question for the player, so the photo may set the scene but
  // never name an option.
  test('the photo never gives an option away', () => {
    for (const quiz of QUIZZES) {
      for (const q of quiz.questions) {
        const alt = quizImage(q.imageId)?.alt.toLowerCase() ?? '';
        for (const option of q.options) {
          assert.ok(
            !alt.includes(option.toLowerCase()),
            `${q.id}: the photo "${alt}" names the option "${option}"`,
          );
        }
        assert.ok(
          !q.question.toLowerCase().includes(q.options[q.answer].toLowerCase()),
          `${q.id}: the question already contains its answer`,
        );
      }
    }
  });

  test('quizzes are themes, not single leagues', () => {
    for (const quiz of QUIZZES) {
      assert.doesNotMatch(quiz.title, /\b(NFL|NBA|MLB|NHL|NASCAR)\b/, `${quiz.slug} is one league`);
    }
  });

  test('a quiz is found by slug and nothing else', async () => {
    assert.equal(getQuizInfo('famous-firsts')?.title, 'Famous Firsts');
    assert.equal((await loadQuiz('famous-firsts'))?.questions.length, 10);
    assert.equal(getQuizInfo('nope'), undefined);
    assert.equal(await loadQuiz('nope'), undefined);
    assert.equal(await loadQuiz(undefined), undefined);
  });

  test('scores are capped at 1,000 and verdicts cover the range', () => {
    assert.equal(quizScore(0), 0);
    assert.equal(quizScore(7), 700);
    assert.equal(quizScore(10), 1000);
    assert.equal(quizScore(12), 1000);
    assert.equal(quizScore(-1), 0);
    assert.match(quizVerdict(10, 10), /Perfect/);
    assert.ok(quizVerdict(0, 10).length > 0);
  });

  test('lifelines cost part of the question and never go below zero', () => {
    assert.equal(questionPoints([]), POINTS_PER_QUESTION);
    assert.equal(questionPoints(['fifty']), 50);
    assert.equal(questionPoints(['time']), 80);
    assert.equal(questionPoints(['retry']), 60);
    assert.equal(questionPoints(['fifty', 'retry']), 10);
    assert.equal(questionPoints(['fifty', 'time', 'retry']), 0);
    assert.equal(new Set(LIFELINES.map((lifeline) => lifeline.id)).size, LIFELINES.length);
    assert.equal(QUESTION_SECONDS, 30);
  });

  test('a 50:50 hides two wrong options and never the answer', () => {
    for (const quiz of QUIZZES) {
      for (const question of quiz.questions) {
        for (const seed of [0, 0.3, 0.6, 0.99]) {
          const hidden = fiftyFiftyHidden(question, () => seed);
          assert.equal(hidden.length, 2);
          assert.equal(new Set(hidden).size, 2);
          assert.ok(!hidden.includes(question.answer), `${question.id} hid the answer`);
          for (const option of hidden) assert.ok(option >= 0 && option < question.options.length);
        }
      }
    }
  });

  test('the sitemap lists every quiz', () => {
    const sitemap = readFileSync(
      join(import.meta.dirname ?? '.', '..', 'public', 'sitemap.xml'),
      'utf8',
    );
    for (const quiz of QUIZZES) {
      assert.ok(
        sitemap.includes(`https://geo-arena-six.vercel.app/quiz/${quiz.slug}<`),
        `the sitemap is missing /quiz/${quiz.slug}`,
      );
    }
  });
});
