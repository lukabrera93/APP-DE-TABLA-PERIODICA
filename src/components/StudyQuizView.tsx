import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import { ELEMENTS } from '../data/elements';
import { Translations } from '../i18n/translations';
import {
  ChemicalElement,
  Language,
  QuizQuestion,
  QuizScope,
  QuizSessionRecord,
  QuizTopic,
} from '../types/chemistry';

interface StudyQuizViewProps {
  language: Language;
  onSessionComplete: (record: QuizSessionRecord) => void;
  t: Translations;
}

const TOPICS: QuizTopic[] = ['mixed', 'symbols', 'numbers', 'categories', 'electronegativity', 'states'];
const SCOPES: QuizScope[] = ['all', 'first-36', 'metals', 'nonmetals'];
const COUNTS = [5, 10, 15, 25];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPoolForScope(scope: QuizScope): ChemicalElement[] {
  if (scope === 'first-36') return ELEMENTS.filter((e) => e.number <= 36);
  if (scope === 'metals') {
    return ELEMENTS.filter((e) =>
      ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'lanthanide', 'actinide'].includes(
        e.category
      )
    );
  }
  if (scope === 'nonmetals') {
    return ELEMENTS.filter((e) =>
      ['reactive-nonmetal', 'noble-gas', 'metalloid'].includes(e.category)
    );
  }
  return ELEMENTS;
}

function buildQuestions(
  topic: QuizTopic,
  scope: QuizScope,
  count: number,
  language: Language,
  t: Translations
): QuizQuestion[] {
  const pool = getPoolForScope(scope);
  const effectiveTopics: Exclude<QuizTopic, 'mixed'>[] =
    topic === 'mixed'
      ? ['symbols', 'numbers', 'categories', 'electronegativity', 'states']
      : [topic];

  const questions: QuizQuestion[] = [];
  const shuffledPool = shuffle(pool);

  for (let i = 0; i < count; i++) {
    const el = shuffledPool[i % shuffledPool.length];
    const subTopic = effectiveTopics[i % effectiveTopics.length];
    const elName = el.names[language];

    if (subTopic === 'symbols') {
      const askSymbol = i % 2 === 0;
      const distractors = shuffle(pool.filter((p) => p.number !== el.number)).slice(0, 3);
      if (askSymbol) {
        const options = shuffle([el.symbol, ...distractors.map((d) => d.symbol)]);
        questions.push({
          id: `${i}-${el.number}-sym`,
          element: el,
          prompt: t.study.prompts.symbolFor(elName),
          options,
          correctAnswer: el.symbol,
          explanation: t.study.explanations.symbol(elName, el.symbol, el.number),
        });
      } else {
        const options = shuffle([elName, ...distractors.map((d) => d.names[language])]);
        questions.push({
          id: `${i}-${el.number}-name`,
          element: el,
          prompt: t.study.prompts.nameForSymbol(el.symbol),
          options,
          correctAnswer: elName,
          explanation: t.study.explanations.symbol(elName, el.symbol, el.number),
        });
      }
    } else if (subTopic === 'numbers') {
      const distractors = shuffle(pool.filter((p) => p.number !== el.number)).slice(0, 3);
      const options = shuffle([String(el.number), ...distractors.map((d) => String(d.number))]);
      questions.push({
        id: `${i}-${el.number}-num`,
        element: el,
        prompt: t.study.prompts.numberFor(elName, el.symbol),
        options,
        correctAnswer: String(el.number),
        explanation: t.study.explanations.number(elName, el.symbol, el.number),
      });
    } else if (subTopic === 'categories') {
      const correctCat = t.categories[el.category];
      const allCats = Array.from(new Set(pool.map((p) => t.categories[p.category])));
      const otherCats = shuffle(allCats.filter((c) => c !== correctCat)).slice(0, 3);
      const options = shuffle([correctCat, ...otherCats]);
      questions.push({
        id: `${i}-${el.number}-cat`,
        element: el,
        prompt: t.study.prompts.categoryFor(elName, el.symbol),
        options,
        correctAnswer: correctCat,
        explanation: t.study.explanations.category(elName, correctCat, el.group),
      });
    } else if (subTopic === 'electronegativity') {
      const enPool = pool.filter((p) => p.electronegativity !== null);
      const base = enPool[i % enPool.length] || ELEMENTS[7];
      const rivals = shuffle(
        enPool.filter(
          (p) =>
            p.number !== base.number &&
            p.electronegativity !== null &&
            Math.abs((p.electronegativity ?? 0) - (base.electronegativity ?? 0)) >= 0.25
        )
      ).slice(0, 3);
      const group = [base, ...rivals];
      const winner = group.reduce((best, cur) =>
        (cur.electronegativity ?? 0) > (best.electronegativity ?? 0) ? cur : best
      );
      const runnerUp = group.find((g) => g.number !== winner.number) || base;
      const options = shuffle(group.map((g) => `${g.names[language]} (${g.symbol})`));
      const winnerLabel = `${winner.names[language]} (${winner.symbol})`;
      questions.push({
        id: `${i}-${winner.number}-en`,
        element: winner,
        prompt: t.study.prompts.higherEn(winner.names[language], runnerUp.names[language]),
        options,
        correctAnswer: winnerLabel,
        explanation: t.study.explanations.en(
          winner.names[language],
          winner.electronegativity ?? 0,
          runnerUp.names[language],
          runnerUp.electronegativity ?? 0
        ),
      });
    } else {
      const correctState = t.states[el.stateAtSTP];
      const options = [t.states.solid, t.states.liquid, t.states.gas];
      questions.push({
        id: `${i}-${el.number}-state`,
        element: el,
        prompt: t.study.prompts.stateFor(elName, el.symbol),
        options,
        correctAnswer: correctState,
        explanation: t.study.explanations.state(elName, correctState),
      });
    }
  }

  return questions;
}

export const StudyQuizView: React.FC<StudyQuizViewProps> = ({
  language,
  onSessionComplete,
  t,
}) => {
  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [topic, setTopic] = useState<QuizTopic>('mixed');
  const [scope, setScope] = useState<QuizScope>('first-36');
  const [count, setCount] = useState<number>(10);

  const [phase, setPhase] = useState<'setup' | 'active' | 'summary'>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [finalDuration, setFinalDuration] = useState<number>(0);

  const startSession = () => {
    const qs = buildQuestions(topic, scope, count, language, t);
    setQuestions(qs);
    setCurrentIdx(0);
    setSelectedOption(null);
    setRevealed(false);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setStartedAt(Date.now());
    setPhase('active');
  };

  const currentQ = questions[currentIdx];

  const handleSelectOption = (opt: string) => {
    if (selectedOption !== null || !currentQ) return;
    setSelectedOption(opt);
    const isCorrect = opt === currentQ.correctAnswer;
    if (isCorrect) {
      const nextStreak = streak + 1;
      setCorrectCount((c) => c + 1);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
    } else {
      setStreak(0);
    }
  };

  const advanceQuestion = (overrideCorrectDelta = 0, overrideBestStreak = bestStreak) => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
      setSelectedOption(null);
      setRevealed(false);
    } else {
      const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      setFinalDuration(dur);
      const totalCorrect = correctCount + overrideCorrectDelta;
      onSessionComplete({
        id: `quiz-${Date.now()}`,
        timestamp: Date.now(),
        mode,
        topic,
        scope,
        totalQuestions: questions.length,
        correctCount: totalCorrect,
        bestStreak: overrideBestStreak,
        durationSeconds: dur,
      });
      setPhase('summary');
    }
  };

  const handleFlashcardDecision = (knew: boolean) => {
    let delta = 0;
    let nextBest = bestStreak;
    if (knew) {
      delta = 1;
      const nextStreak = streak + 1;
      setCorrectCount((c) => c + 1);
      setStreak(nextStreak);
      nextBest = Math.max(bestStreak, nextStreak);
      setBestStreak(nextBest);
    } else {
      setStreak(0);
    }
    advanceQuestion(delta, nextBest);
  };

  // Keyboard shortcuts (1-4 for options, Enter for next)
  useEffect(() => {
    if (phase !== 'active' || !currentQ) return;
    const onKey = (e: KeyboardEvent) => {
      if (mode === 'quiz') {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQ.options.length && selectedOption === null) {
          handleSelectOption(currentQ.options[num - 1]);
        } else if (e.key === 'Enter' && selectedOption !== null) {
          advanceQuestion();
        }
      } else if (mode === 'flashcards' && e.key === ' ') {
        e.preventDefault();
        setRevealed((r) => !r);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <section className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
          {t.study.title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {t.study.subtitle}
        </p>
      </div>

      {phase === 'setup' && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
          <div className="space-y-5">
            {/* Format */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.study.modeLabel}
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'quiz', label: t.study.quizMode },
                    { id: 'flashcards', label: t.study.flashcardMode },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      mode === m.id
                        ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic */}
            <div>
              <label htmlFor="quiz-topic" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.study.topicLabel}
              </label>
              <select
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as QuizTopic)}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {TOPICS.map((tp) => (
                  <option key={tp} value={tp}>
                    {t.study.topics[tp]}
                  </option>
                ))}
              </select>
            </div>

            {/* Scope */}
            <div>
              <label htmlFor="quiz-scope" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.study.scopeLabel}
              </label>
              <select
                id="quiz-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value as QuizScope)}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {SCOPES.map((sc) => (
                  <option key={sc} value={sc}>
                    {t.study.scopes[sc]}
                  </option>
                ))}
              </select>
            </div>

            {/* Count */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.study.countLabel}
              </span>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {COUNTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCount(c)}
                    className={`rounded-lg border py-2 font-mono text-sm font-semibold transition-colors cursor-pointer tabular-nums ${
                      count === c
                        ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={startSession}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{t.study.startSession}</span>
            </button>
          </div>
        </div>
      )}

      {phase === 'active' && currentQ && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
          {/* Session Header Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 text-xs dark:border-slate-800">
            <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
              {t.study.questionOf} {currentIdx + 1} / {questions.length}
            </span>
            <div className="flex items-center gap-4 font-mono tabular-nums">
              <span className="text-slate-600 dark:text-slate-400">
                {t.study.score}: <strong className="text-slate-900 dark:text-slate-50">{correctCount}</strong>
              </span>
              <span className="text-sky-600 dark:text-sky-400">
                {t.study.streak}: <strong>{streak}</strong>
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-sky-600 transition-transform duration-200 dark:bg-sky-400"
              style={{
                width: '100%',
                transform: `translateX(-${100 - ((currentIdx + 1) / questions.length) * 100}%)`,
              }}
            />
          </div>

          <h2 className="mt-6 text-lg font-bold text-slate-900 dark:text-slate-50 sm:text-xl">
            {currentQ.prompt}
          </h2>

          {mode === 'quiz' ? (
            <>
              <div className="mt-5 grid grid-cols-1 gap-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = opt === currentQ.correctAnswer;
                  const isSelected = opt === selectedOption;

                  let styleClass =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500';
                  if (isAnswered) {
                    if (isCorrect) {
                      styleClass =
                        'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (isSelected) {
                      styleClass =
                        'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      styleClass =
                        'border-slate-200 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(opt)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors active:scale-[0.99] cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-slate-400 tabular-nums">{idx + 1}.</span>
                        <span>{opt}</span>
                      </span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {selectedOption === currentQ.correctAnswer ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {t.study.correctLabel}
                      </span>
                    ) : (
                      <span className="text-rose-600 dark:text-rose-400">
                        {t.study.incorrectLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    {currentQ.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() => advanceQuestion()}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 < questions.length
                        ? t.study.nextQuestion
                        : t.study.finishSession}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-6 space-y-4">
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="w-full rounded-lg border border-sky-600 bg-sky-50 py-3 text-sm font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-300 cursor-pointer"
                >
                  {t.study.revealAnswer}
                </button>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-lg font-bold text-sky-600 dark:text-sky-400">
                    {currentQ.correctAnswer}
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {currentQ.explanation}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleFlashcardDecision(false)}
                      className="min-h-[48px] rounded-xl border border-rose-300 bg-rose-50 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 active:scale-[0.98] dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 cursor-pointer"
                    >
                      {t.study.needsReview}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFlashcardDecision(true)}
                      className="min-h-[48px] rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 cursor-pointer"
                    >
                      {t.study.knewIt}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {phase === 'summary' && (
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            {t.study.sessionComplete}
          </h2>
          <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-slate-200 py-4 dark:border-slate-800">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.study.accuracy}</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums">
                {Math.round((correctCount / Math.max(1, questions.length)) * 100)}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.study.bestStreak}</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {bestStreak}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.study.duration}</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {finalDuration}s
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.study.tryAgain}</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {t.study.backToSetup}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
