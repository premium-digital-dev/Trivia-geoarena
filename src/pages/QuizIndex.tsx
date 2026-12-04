/**
 * The list of sports trivia quizzes.
 *
 * The first quiz gets a large featured card; the rest sit in a grid below.
 * Each card shows the credited photo of the venue the quiz opens with. Chips
 * above the list narrow it to one sport.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Play, Trophy } from 'lucide-react';
import FadeImage from '@/components/FadeImage';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import { useGameStore } from '@/lib/game-store';
import {
  QUIZ_CATALOG,
  QUIZ_CATEGORIES,
  POINTS_PER_QUESTION,
  QUESTION_SECONDS,
  quizImage,
  type QuizCategory,
  type QuizInfo,
} from '@/lib/quizzes';

/** The first-play score of a quiz already played, which is the one that counted. */
function PlayedMark({ score, className = '' }: { score: number | undefined; className?: string }) {
  if (score === undefined) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${className}`}
      title="Your first score. Replays are practice."
    >
      <Check className="w-3.5 h-3.5" />
      {score.toLocaleString('en-US')}
    </span>
  );
}

function PhotoCredit({ quiz, className = '' }: { quiz: QuizInfo; className?: string }) {
  const image = quizImage(quiz.coverImageId);
  if (!image) return null;
  return (
    <p className={`text-[10px] leading-tight opacity-70 truncate ${className}`}>
      {image.creditUrl ? (
        <a href={image.creditUrl} target="_blank" rel="noreferrer noopener" className="underline">
          {image.credit}
        </a>
      ) : (
        image.credit
      )}
    </p>
  );
}

export default function QuizIndex() {
  const [category, setCategory] = useState<QuizCategory | 'All'>('All');
  const shown = category === 'All' ? QUIZ_CATALOG : QUIZ_CATALOG.filter((quiz) => quiz.category === category);
  const [featured, ...rest] = shown;
  const featuredImage = quizImage(featured.coverImageId);
  const { quizScores } = useGameStore();
  const categories = (['All', ...QUIZ_CATEGORIES] as const).filter(
    (name) => name === 'All' || QUIZ_CATALOG.some((quiz) => quiz.category === name),
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Seo
        title="Sports Trivia Quizzes"
        description="Ten-question sports trivia quizzes about America’s famous stadiums, arenas and moments. Four options, one right answer, 1,000 points to win."
        path="/quiz"
      />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Sports Quizzes</h1>
        <p className="mt-2 text-muted-foreground">
          Ten questions, {QUESTION_SECONDS} seconds each, {POINTS_PER_QUESTION} points for every
          right answer. Stuck? A 50:50, extra time or a second chance helps, for part of the
          points. Only your first try at a quiz earns XP.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter quizzes by sport">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setCategory(name)}
            aria-pressed={category === name}
            className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-colors ${
              category === name
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-foreground hover:border-primary'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <motion.div
        key={featured.slug}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#d6303f] to-[#12141A] text-white shadow-xl"
      >
        <div className="grid md:grid-cols-2 items-center gap-6 p-6 sm:p-10">
          <div className="order-2 md:order-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#12141A]">
              <Trophy className="w-3.5 h-3.5" />
              Featured quiz
            </span>
            <PlayedMark score={quizScores[featured.slug]} className="ml-2 bg-white/20 text-white" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight">{featured.title}</h2>
            <p className="mt-3 text-white/85 text-lg max-w-md">{featured.description}</p>
            <Button
              asChild
              size="lg"
              className="mt-6 rounded-full px-8 h-12 bg-white text-primary font-semibold hover:bg-white/90"
            >
              <Link to={`/quiz/${featured.slug}`}>
                <Play className="w-4 h-4 mr-2" />
                Start Playing
              </Link>
            </Button>
          </div>
          {featuredImage && (
            <div className="order-1 md:order-2">
              <FadeImage loading="eager"
                src={featuredImage.url}
                alt={featuredImage.alt}
                className="w-full aspect-[4/3] object-cover rounded-2xl ring-4 ring-white/20 shadow-2xl md:rotate-2"
              />
              <PhotoCredit quiz={featured} className="mt-2 text-white" />
            </div>
          )}
        </div>
      </motion.div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((quiz, index) => {
          const image = quizImage(quiz.coverImageId);
          return (
            <motion.div
              key={quiz.slug}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: Math.min(0.1 + index * 0.05, 0.5) }}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg transition-shadow"
            >
              <Link to={`/quiz/${quiz.slug}`} className="block">
                {image && (
                  <FadeImage
                    src={image.url}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                )}
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <PhotoCredit quiz={quiz} className="text-muted-foreground -mt-2 mb-2" />
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold text-card-foreground">{quiz.title}</h3>
                  <PlayedMark
                    score={quizScores[quiz.slug]}
                    className="mt-1 shrink-0 bg-primary/10 text-primary"
                  />
                </div>
                <p className="mt-1 text-sm text-muted-foreground flex-1">{quiz.description}</p>
                <Button asChild className="mt-4 rounded-full w-full font-semibold">
                  <Link to={`/quiz/${quiz.slug}`}>
                    <Play className="w-4 h-4 mr-2" />
                    Start Playing
                  </Link>
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
