/**
 * One sports trivia quiz: ten questions, four options each.
 *
 * The player picks an option before the 30-second clock runs out, sees right
 * away whether it was right, reads why, and moves on. Three lifelines, each
 * once per quiz, help with a hard question for part of its points. The photo is the real venue the question is about, with
 * its credit underneath. At the end there is a score out of 1,000, a way to
 * share it and a way to join the newsletter.
 *
 * The questions come in their own small chunk, fetched when the page opens.
 */

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Clock, RotateCcw, Share2, X } from 'lucide-react';
import FadeImage from '@/components/FadeImage';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import NewsletterSignup from '@/components/NewsletterSignup';
import { ShareChannels } from '@/components/ShareSheet';
import NotFound from '@/pages/NotFound';
import { SITE_URL } from '@/lib/site-content';
import { ANALYTICS_EVENTS, trackEvent } from '@/lib/analytics';
import { useGameStore } from '@/lib/game-store';
import { quizPlayed, quizXpGain } from '@/lib/game-state';
import {
  QUIZ_CATALOG,
  EXTRA_SECONDS,
  LIFELINES,
  QUESTION_SECONDS,
  fiftyFiftyHidden,
  getQuizInfo,
  loadQuiz,
  questionPoints,
  quizImage,
  quizVerdict,
  type LifelineId,
  type Quiz,
} from '@/lib/quizzes';

function shareUrl(slug: string): string {
  const url = new URL(`/quiz/${slug}`, SITE_URL.endsWith('/') ? SITE_URL : `${SITE_URL}/`);
  url.searchParams.set('utm_source', 'quiz');
  url.searchParams.set('utm_medium', 'social');
  return url.toString();
}

/** Up to three other quizzes, from the same category first. */
function moreQuizzes(quiz: Quiz) {
  const start = QUIZ_CATALOG.findIndex((other) => other.slug === quiz.slug);
  const rotated = [...QUIZ_CATALOG.slice(start + 1), ...QUIZ_CATALOG.slice(0, start)];
  return [
    ...rotated.filter((other) => other.category === quiz.category),
    ...rotated.filter((other) => other.category !== quiz.category),
  ].slice(0, 3);
}

export default function QuizPage() {
  const { slug } = useParams();
  const info = getQuizInfo(slug);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    setQuiz(null);
    setFailed(false);
    loadQuiz(slug)
      .then((loaded) => {
        if (current && loaded) setQuiz(loaded);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [slug]);

  if (!info) return <NotFound />;

  if (!quiz || quiz.slug !== info.slug) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Seo
          title={`${info.title} Quiz`}
          description={`${info.description} Ten questions, four options, 1,000 points.`}
          path={`/quiz/${info.slug}`}
          image={quizImage(info.coverImageId)?.url}
        />
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-xl">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{info.title}</p>
          {failed ? (
            <>
              <p className="mt-3 text-lg font-semibold text-card-foreground">
                The quiz did not load.
              </p>
              <Button onClick={() => window.location.reload()} className="mt-4 rounded-full px-8">
                Try again
              </Button>
            </>
          ) : (
            <p className="mt-3 text-lg font-semibold text-card-foreground animate-pulse">
              Loading questions…
            </p>
          )}
        </div>
      </div>
    );
  }

  return <QuizGame key={quiz.slug} quiz={quiz} />;
}

function QuizGame({ quiz }: { quiz: Quiz }) {

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [copied, setCopied] = useState(false);
  // The XP this play earned; only the first play of a quiz pays. A replay
  // is practice, and `firstScore` keeps the score that counted.
  const [xpGain, setXpGain] = useState(0);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  // The clock and the lifelines. `spent` is what this quiz has used up,
  // `used` what was used on the question on screen.
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [spent, setSpent] = useState<LifelineId[]>([]);
  const [used, setUsed] = useState<LifelineId[]>([]);
  const [hidden, setHidden] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]);
  const { quizScores, completeQuiz } = useGameStore();

  const answered = picked !== null || timedOut;

  const resetQuestion = () => {
    setPicked(null);
    setTimedOut(false);
    setSecondsLeft(QUESTION_SECONDS);
    setUsed([]);
    setHidden([]);
    setMissed([]);
  };

  const resetQuiz = () => {
    resetQuestion();
    setIndex(0);
    setCorrect(0);
    setScore(0);
    setSpent([]);
    setFinished(false);
    setCopied(false);
    setXpGain(0);
    setFirstScore(null);
  };

  // A new quiz from the "more quizzes" links mounts a fresh game.
  useEffect(() => {
    trackEvent(ANALYTICS_EVENTS.quizStart, { quiz: quiz.slug });
  }, [quiz.slug]);

  // One tick a second while the question is open; at zero it is lost.
  useEffect(() => {
    if (finished || answered) return;
    if (secondsLeft <= 0) {
      setTimedOut(true);
      return;
    }
    const tick = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(tick);
  }, [secondsLeft, answered, finished]);

  const total = quiz.questions.length;
  const question = quiz.questions[index];
  const image = quizImage(question.imageId);
  const earned = picked === question.answer ? questionPoints(used) : 0;

  const choose = (option: number) => {
    if (answered || hidden.includes(option) || missed.includes(option)) return;
    if (option === question.answer) {
      setPicked(option);
      setCorrect((value) => value + 1);
      setScore((value) => value + questionPoints(used));
      return;
    }
    // A second chance turns the first wrong pick into a crossed-out option.
    if (used.includes('retry') && missed.length === 0) {
      setMissed([option]);
      return;
    }
    setPicked(option);
  };

  const takeLifeline = (id: LifelineId) => {
    if (answered || spent.includes(id)) return;
    setSpent((value) => [...value, id]);
    setUsed((value) => [...value, id]);
    if (id === 'fifty') {
      setHidden(fiftyFiftyHidden(question).filter((option) => !missed.includes(option)));
    }
    if (id === 'time') setSecondsLeft((value) => value + EXTRA_SECONDS);
    trackEvent(ANALYTICS_EVENTS.quizLifeline, { quiz: quiz.slug, lifeline: id });
  };

  const next = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      resetQuestion();
      return;
    }
    setFinished(true);
    setXpGain(quizXpGain({ quizScores }, quiz.slug, score));
    setFirstScore(quizPlayed({ quizScores }, quiz.slug) ? quizScores[quiz.slug] : null);
    completeQuiz(quiz.slug, score);
    trackEvent(ANALYTICS_EVENTS.quizComplete, { quiz: quiz.slug, score, correct });
  };

  const restart = resetQuiz;

  const sharePayload = {
    text: `I scored ${score}/1,000 on the ${quiz.title} quiz. Can you beat it?`,
    url: shareUrl(quiz.slug),
  };

  const share = async () => {
    const { text, url } = sharePayload;
    trackEvent(ANALYTICS_EVENTS.share, { source: 'quiz', quiz: quiz.slug });
    if (navigator.share) {
      try {
        await navigator.share({ title: quiz.title, text, url });
        return;
      } catch {
        // Cancelled, or not allowed here; fall back to the clipboard.
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const others = moreQuizzes(quiz);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Seo
        title={`${quiz.title} Quiz`}
        description={`${quiz.description} Ten questions, four options, 1,000 points.`}
        path={`/quiz/${quiz.slug}`}
        image={quizImage(quiz.coverImageId)?.url}
      />

      <Link
        to="/quiz"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        All quizzes
      </Link>

      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
        <div className="flex items-center justify-between gap-3 bg-primary px-5 sm:px-8 py-4 text-primary-foreground">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-white/75 truncate">
              {quiz.title}
              {!finished && quizPlayed({ quizScores }, quiz.slug) && ' · Practice run'}
            </p>
            <p className="text-lg font-bold">
              {finished ? 'Final score' : `${index + 1} / ${total} Questions`}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-[#12141A]">
            {score.toLocaleString('en-US')} Points
          </span>
        </div>
        <div className="h-1.5 bg-primary/15">
          <div
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${((finished ? total : index + (answered ? 1 : 0)) / total) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          {finished ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 sm:p-10 text-center"
            >
              <p className="text-6xl sm:text-7xl font-bold text-primary">
                {score.toLocaleString('en-US')}
                <span className="text-2xl sm:text-3xl text-muted-foreground"> / 1,000</span>
              </p>
              <p className="mt-3 text-xl font-semibold text-card-foreground">
                {quizVerdict(correct, total)}
              </p>
              <p className="mt-1 text-muted-foreground">
                {correct} of {total} right
              </p>
              {firstScore !== null ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  Practice run. XP only counts on your first try, when you scored{' '}
                  {firstScore.toLocaleString('en-US')}.
                </p>
              ) : xpGain > 0 ? (
                <p className="mt-4 inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-[#12141A]">
                  +{xpGain.toLocaleString('en-US')} XP towards your level
                </p>
              ) : null}

              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={share} size="lg" className="rounded-full px-8 font-semibold">
                  <Share2 className="w-4 h-4 mr-2" />
                  {copied ? 'Link copied' : 'Challenge a friend'}
                </Button>
                <Button
                  onClick={restart}
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 font-semibold"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Play again
                </Button>
              </div>

              <div className="mt-4 max-w-md mx-auto">
                <ShareChannels payload={sharePayload} analytics={{ source: 'quiz', quiz: quiz.slug }} />
              </div>

              <div className="mt-10 max-w-md mx-auto text-left">
                <NewsletterSignup source="quiz" />
              </div>

              <div className="mt-10 text-left">
                <h2 className="text-lg font-bold text-card-foreground mb-4">More quizzes</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {others.map((other) => {
                    const cover = quizImage(other.coverImageId);
                    return (
                      <Link
                        key={other.slug}
                        to={`/quiz/${other.slug}`}
                        className="group overflow-hidden rounded-2xl border border-border bg-background hover:shadow-md transition-shadow"
                      >
                        {cover && (
                          <FadeImage
                            src={cover.url}
                            alt={cover.alt}
                            loading="lazy"
                            className="w-full aspect-[16/10] object-cover"
                          />
                        )}
                        <p className="p-3 font-semibold text-foreground group-hover:text-primary">
                          {other.title}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="p-5 sm:p-8"
            >
              {/* The columns ignore their content's width, so a long photo
                  credit can never widen the photo; every photo gets the same
                  4:3 frame. */}
              <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center">
                {image && (
                  <figure className="min-w-0">
                    <FadeImage loading="eager"
                      src={image.url}
                      alt={image.alt}
                      className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md"
                    />
                    <figcaption className="mt-1.5 text-[11px] leading-tight text-muted-foreground truncate">
                      {image.creditUrl ? (
                        <a
                          href={image.creditUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          title={image.credit}
                          className="underline hover:text-foreground"
                        >
                          {image.credit}
                        </a>
                      ) : (
                        image.credit
                      )}
                    </figcaption>
                  </figure>
                )}
                <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-card-foreground">
                  {question.question}
                </h1>
              </div>

              {/* The clock and the lifelines */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold tabular-nums ${
                    answered
                      ? 'bg-muted text-muted-foreground'
                      : secondsLeft <= 10
                        ? 'bg-primary text-primary-foreground animate-pulse'
                        : 'bg-foreground/10 text-foreground'
                  }`}
                  aria-live="off"
                >
                  <Clock className="w-4 h-4" />
                  0:{String(Math.max(0, secondsLeft)).padStart(2, '0')}
                </div>
                <div className="flex flex-wrap gap-2 sm:ml-auto">
                  {LIFELINES.map((lifeline) => {
                    const isSpent = spent.includes(lifeline.id);
                    return (
                      <button
                        key={lifeline.id}
                        type="button"
                        onClick={() => takeLifeline(lifeline.id)}
                        disabled={answered || isSpent}
                        title={`${lifeline.description}. Costs ${lifeline.cost} points if you get it right. Once per quiz.`}
                        className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition-colors disabled:cursor-default ${
                          used.includes(lifeline.id)
                            ? 'border-accent bg-accent text-[#12141A]'
                            : isSpent
                              ? 'border-border text-muted-foreground line-through opacity-50'
                              : 'border-accent text-foreground hover:bg-accent/20 disabled:opacity-50'
                        }`}
                      >
                        {lifeline.label}
                        <span className="ml-1.5 font-semibold text-xs opacity-75">-{lifeline.cost}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div
                  className={`h-full transition-all duration-1000 ease-linear ${
                    secondsLeft <= 10 ? 'bg-primary' : 'bg-accent'
                  }`}
                  style={{ width: `${Math.min(100, (Math.max(0, secondsLeft) / QUESTION_SECONDS) * 100)}%` }}
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => {
                  const isAnswer = optionIndex === question.answer;
                  const isPicked = optionIndex === picked;
                  const isHidden = hidden.includes(optionIndex);
                  const isMissed = missed.includes(optionIndex);
                  let style =
                    'border-border bg-background text-foreground hover:border-primary hover:bg-primary/5';
                  if (answered && isAnswer) {
                    style = 'border-green-600 bg-green-600 text-white';
                  } else if (isHidden) {
                    style = 'border-dashed border-border bg-background text-muted-foreground line-through opacity-40';
                  } else if ((answered && isPicked) || isMissed) {
                    style = 'border-primary bg-primary/10 text-primary';
                  } else if (answered) {
                    style = 'border-border bg-background text-muted-foreground opacity-60';
                  }
                  // A 50:50 crosses the options out in place, so the others do not jump.
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(optionIndex)}
                      disabled={answered || isHidden || isMissed}
                      className={`flex items-center justify-between gap-3 rounded-full border-2 px-6 py-3.5 text-left font-semibold transition-all disabled:cursor-default ${style}`}
                    >
                      <span>{option}</span>
                      {answered && isAnswer && <Check className="w-5 h-5 shrink-0" />}
                      {((answered && isPicked && !isAnswer) || isMissed) && (
                        <X className="w-5 h-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {!answered && missed.length > 0 && (
                <p className="mt-4 font-semibold text-primary">Not that one. One more try.</p>
              )}

              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 border-t border-border pt-6"
                >
                  <div className="flex flex-col-reverse sm:flex-row sm:items-start gap-5">
                    <div className="flex-1">
                      <p
                        className={`font-bold ${
                          picked === question.answer ? 'text-green-600' : 'text-primary'
                        }`}
                      >
                        {picked === question.answer
                          ? `Correct! +${earned} points`
                          : timedOut
                            ? `Time's up. The answer is ${question.options[question.answer]}.`
                            : `Not quite. The answer is ${question.options[question.answer]}.`}
                      </p>
                      <p className="mt-2 text-muted-foreground leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                    <Button
                      onClick={next}
                      size="lg"
                      autoFocus
                      className="rounded-full px-8 font-semibold shrink-0"
                    >
                      {index + 1 < total ? 'Next Question' : 'See my score'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
