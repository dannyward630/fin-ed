import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import ts from 'typescript';

const root = join(import.meta.dirname, '..');
const read = (file) => readFileSync(join(root, file), 'utf8');

const compiled = ts.transpileModule(read('lib/sample-lesson.ts'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const lessonModule = { exports: {} };
new Function('module', 'exports', compiled)(lessonModule, lessonModule.exports);
const { initialLessonProgress, lessonProgressReducer, lessonLanguages, sampleLesson } =
  lessonModule.exports;

const choose = (state, choice) => lessonProgressReducer(state, { type: 'choose', choice });
const next = (state) => lessonProgressReducer(state, { type: 'next' });

test('both lesson languages use matching concepts, correct answers and numeric examples', () => {
  assert.deepEqual(lessonLanguages, ['en', 'hi']);
  assert.equal(sampleLesson.en.length, 3);
  assert.deepEqual(
    sampleLesson.en.map(({ id, correct }) => ({ id, correct })),
    sampleLesson.hi.map(({ id, correct }) => ({ id, correct }))
  );
  for (const cards of Object.values(sampleLesson)) {
    for (const card of cards) {
      assert.ok(card.title && card.explanation && card.example && card.question && card.feedback);
      assert.equal(card.choices.length, 3);
      assert.equal(new Set(card.choices).size, card.choices.length);
      assert.ok(card.correct >= 0 && card.correct < card.choices.length);
    }
    for (const [amount, label] of [
      ['₹106', cards[0].example],
      ['₹10', cards[2].question],
    ]) {
      assert.ok(label.includes(amount));
    }
  }
  assert.equal(sampleLesson.en[0].choices[sampleLesson.en[0].correct], '₹106');
  assert.equal(sampleLesson.hi[0].choices[sampleLesson.hi[0].correct], '₹106');
});

test('wrong and invalid choices cannot advance; a correct choice locks the exercise', () => {
  const initial = initialLessonProgress;
  assert.deepEqual(initial, { step: 0, choice: null });
  assert.equal(next(initial), initial);
  for (const invalid of [-1, 3, 0.5, NaN, Infinity]) {
    assert.equal(choose(initial, invalid), initial);
  }

  const wrong = choose(initial, 0);
  assert.deepEqual(wrong, { step: 0, choice: 0 });
  assert.equal(next(wrong), wrong);
  const right = choose(wrong, 1);
  assert.deepEqual(right, { step: 0, choice: 1 });
  assert.equal(choose(right, 2), right);
  assert.deepEqual(next(right), { step: 1, choice: null });
  assert.deepEqual(initial, { step: 0, choice: null });
});

test('all three exercises can be completed and restarted without retaining answers', () => {
  let state = initialLessonProgress;
  for (const card of sampleLesson.en) {
    state = next(choose(state, card.correct));
  }
  assert.deepEqual(state, { step: 3, choice: null });
  assert.equal(next(state), state);
  assert.equal(choose(state, 0), state);
  assert.deepEqual(lessonProgressReducer(state, { type: 'reset' }), initialLessonProgress);
});

test('practice route is independent of voice and remote metadata configuration', () => {
  const route = read('app/lesson/page.tsx');
  const view = read('components/app/sample-lesson-view.tsx');
  const layout = read('app/layout.tsx');
  const welcome = read('components/app/welcome-view.tsx');
  assert.match(route, /return <SampleLessonView \/>/);
  assert.match(route, /export const metadata: Metadata/);
  assert.doesNotMatch(layout, /(?:getAppConfig|headers\()/);
  assert.match(welcome, /href="\/lesson" prefetch=\{false\}/);
  assert.match(welcome, /Try lesson without accounts/);
  assert.match(welcome, /onClick=\{onStartCall\}/);
  for (const source of [route, view, read('lib/sample-lesson.ts')]) {
    assert.doesNotMatch(
      source,
      /(?:fetch\(|XMLHttpRequest|WebSocket|useSession|localStorage|sessionStorage|getUserMedia|speechSynthesis|LiveKit)/
    );
  }
  assert.match(view, /role="status"/);
  assert.match(view, /aria-live="polite"/);
  assert.match(view, /<progress\s+aria-labelledby=/);
  assert.match(view, /lang=\{language\}/);
});

test('desktop and mobile navigation lead with the account-free lesson', () => {
  const nav = read('components/app/site-nav.tsx');
  assert.match(
    nav,
    /const NAV_ITEMS = \[\s*\{ href: '\/lesson', label: 'Lesson \(no sign-up\)' \}/
  );
  assert.equal(nav.match(/NAV_ITEMS\.map\(/g)?.length, 2);
  assert.match(nav, /<header[\s\S]*?max-h-dvh/);
  assert.match(nav, /id="mobile-menu"[\s\S]*?overflow-y-auto/);
});

test('solving a card keeps only the chosen answer in the tab order before Next', () => {
  const view = read('components/app/sample-lesson-view.tsx');
  const choiceButton = view.match(/<button\s+key=\{index\}[\s\S]*?<\/button>/)?.[0];
  assert.ok(choiceButton);
  assert.match(choiceButton, /aria-disabled=\{solved\}/);
  assert.match(choiceButton, /tabIndex=\{solved && state\.choice !== index \? -1 : 0\}/);
});

test('each wrong choice keeps its own hint across language changes and retries', () => {
  const expected = [
    [[/price alone/i, /सिर्फ़ कीमत/], null, [/discount/i, /छूट/]],
    [null, [/several businesses/i, /कई कारोबार/], [/one business/i, /एक ही कारोबार/]],
    [[/change again/i, /फिर बदल/], [/sale/i, /बेचा/], null],
  ];
  let state = initialLessonProgress;
  for (const [step, choices] of expected.entries()) {
    const correct = sampleLesson.en[step].correct;
    for (const [choice, patterns] of choices.entries()) {
      if (choice !== correct) state = choose(state, choice);
      for (const [index, language] of lessonLanguages.entries()) {
        const card = sampleLesson[language][step];
        if (choice === correct) {
          assert.equal(card.hints[correct], null);
          continue;
        }
        assert.deepEqual(state, { step, choice });
        const hint = card.hints[state.choice];
        assert.match(hint, patterns[index]);
        assert.ok(!hint.includes(card.choices[correct]));
        assert.equal(next(state), state);
      }
    }
    state = choose(state, correct);
    assert.equal(choose(state, (correct + 1) % 3), state);
    state = next(state);
  }
  assert.deepEqual(state, { step: 3, choice: null });
  assert.deepEqual(lessonProgressReducer(state, { type: 'reset' }), initialLessonProgress);
});
