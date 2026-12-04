import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Calendar,
  Flag,
  Flame,
  Globe,
  MapPin,
  MousePointerClick,
  Play,
  Sparkles,
  Target,
  Trophy,
  Users,
  Wand2,
  Zap,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGameStore } from '@/lib/game-store';
import AdSlot from '@/components/AdSlot';
import NewsletterSignup from '@/components/NewsletterSignup';
import Seo from '@/components/Seo';
import { NEWSLETTER_COPY, NEWSLETTER_ENABLED } from '@/lib/newsletter';
import { formatDayLabel, todayKey } from '@/lib/date-utils';
import { lastPlayedBefore, streakStatus } from '@/lib/activity';
import { streakMultiplier } from '@/lib/game-state';
import { MissionsCard, NextChallengeCountdown, StreakBanner, XpBar } from '@/components/DailyProgress';
import { formatPoints } from '@/lib/game-data';
import { buildReviewQuestions, latestReviewableResult } from '@/lib/review';
import { ANALYTICS_EVENTS, trackEvent } from '@/lib/analytics';
import { CountUp, Reveal, TiltCard } from '@/components/HomeAnimations';

// The globe is the heaviest thing on the page, so it comes in its own file
// and only after the page has painted; the title never waits for it.
const HeroMapGlobe = lazy(() => import('@/components/HeroMapGlobe'));
// The map of the country is further down, so it comes only once the visitor
// is getting close to it.
const UsaVenueMap = lazy(() => import('@/components/UsaVenueMap'));

interface ModeCard {
  to: string;
  title: string;
  description: string;
  icon: typeof Trophy;
  gradient: string;
  badge?: string;
  /** Where the card sits in the grid on a wide screen. */
  span: string;
}

const MODE_CARDS: ModeCard[] = [
  {
    to: '/daily',
    title: 'USA Challenge',
    description:
      'Ten American questions, the same for everyone today. NFL, MLB, NBA and NHL grounds, race tracks and the moments that made them. Keep your streak alive.',
    icon: Flag,
    gradient: 'from-[#ff4757] to-[#ff8a3d]',
    badge: 'Every day',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    to: '/world',
    title: 'World Challenge',
    description: 'Formula 1, the Champions League and the rest of the world. Ten questions.',
    icon: Globe,
    gradient: 'from-amber-400 to-orange-500',
    badge: 'Free',
    span: '',
  },
  {
    to: '/battle',
    title: 'Battle',
    description: '3 rounds against a rival. 30 seconds per question.',
    icon: Zap,
    gradient: 'from-violet-500 to-indigo-500',
    badge: '3 rounds',
    span: '',
  },
  {
    to: '/archive',
    title: 'Archive',
    description: 'Replay any past day and improve your old scores.',
    icon: Calendar,
    gradient: 'from-sky-400 to-blue-600',
    span: '',
  },
  {
    to: '/create',
    title: 'Make a Round',
    description: 'Pick the places yourself, play them and send the link to your friends.',
    icon: Wand2,
    gradient: 'from-emerald-400 to-teal-600',
    span: '',
  },
  {
    to: '/create?tab=tournament',
    title: 'Private Tournament',
    description: 'One code, the same questions for your group and a table that closes on time.',
    icon: Users,
    gradient: 'from-pink-500 to-rose-600',
    span: '',
  },
];

/** The rounds of one sport. Kept here so the home page does not sort the pool. */
const SPORT_ROUNDS = [
  { to: '/round/football', label: 'Football', emoji: '🏈' },
  { to: '/round/baseball', label: 'Baseball', emoji: '⚾' },
  { to: '/round/basketball', label: 'Basketball', emoji: '🏀' },
  { to: '/round/soccer', label: 'Soccer', emoji: '⚽' },
  { to: '/round/racing', label: 'Racing', emoji: '🏁' },
];

const STEPS = [
  {
    icon: Target,
    title: 'Read the clue',
    text: 'A stadium, a race track or a moment in American sport. Ten of them, new every day.',
  },
  {
    icon: MousePointerClick,
    title: 'Click the map',
    text: 'Drop your pin where you think it is. The closer you get, the more you score.',
  },
  {
    icon: Trophy,
    title: 'Climb the table',
    text: 'Up to 1,000 points a day. Keep a streak, beat your friends and the rest of the country.',
  },
];

/** The facts in the hero, true for everyone: they come from the game, not a player. */
const HERO_FACTS = [
  { value: '10', label: 'questions a day' },
  { value: '1,000', label: 'points to win' },
  { value: '400+', label: 'questions to play' },
];

/** What the map of the country holds, beside it. */
const USA_POINTS = [
  { icon: Trophy, text: 'NFL, MLB, NBA and NHL grounds, coast to coast' },
  { icon: Flag, text: 'Race tracks, speedways and the 500s' },
  { icon: Sparkles, text: 'The moments that made American sport' },
];

/** Glass chip on the dark hero. */
const heroChip =
  'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10';

/** The shape of the map of the country, while it loads. */
function UsaMapPlaceholder() {
  return (
    <div aria-hidden="true">
      <div className="h-10 w-64 max-w-full rounded-full bg-white/5" />
      <div className="mt-4 aspect-[16/11] w-full animate-pulse rounded-3xl border border-white/10 bg-white/[0.04] sm:aspect-[16/10]" />
    </div>
  );
}

const Index = () => {
  const {
    streak: savedStreak,
    lastPlayedDate,
    streakFreezes,
    totalScore,
    gamesPlayed,
    isTodayCompleted,
    isRegionCompleted,
    dailyHistory,
  } = useGameStore();
  // The saved streak only updates when a round is played; a lapsed streak
  // shows as zero right away instead of waiting for the next round.
  const streak = streakStatus({ streak: savedStreak, lastPlayedDate, streakFreezes }).streak;
  const [showStreakReward, setShowStreakReward] = useState(false);
  const [showGlobe, setShowGlobe] = useState(false);
  const [globeReady, setGlobeReady] = useState(false);
  const usaRef = useRef<HTMLElement>(null);
  const showUsa = useInView(usaRef, { once: true, margin: '400px 0px' });

  // Show the streak celebration once per day, and only for a real streak.
  useEffect(() => {
    const lastShown = localStorage.getItem('last-streak-shown');
    const today = todayKey();

    if (streak > 1 && lastShown !== today && gamesPlayed > 0) {
      setShowStreakReward(true);
      localStorage.setItem('last-streak-shown', today);
    }
  }, [streak, gamesPlayed]);

  // The globe starts once the browser has a quiet moment after the first paint.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => setShowGlobe(true), { timeout: 1200 });
    return () => cancel(handle);
  }, []);

  const bestScore = dailyHistory.reduce((max, entry) => Math.max(entry.score, max), 0);

  // The last round before today, used to ask the player to beat it.
  const previousRound = useMemo(
    () => lastPlayedBefore(dailyHistory, todayKey()),
    [dailyHistory],
  );

  // The questions from the last round that are worth another go.
  const reviewable = buildReviewQuestions(latestReviewableResult(dailyHistory)?.answers);
  const usaDone = isRegionCompleted('usa');

  return (
    // A visitor who asks the system for less motion gets the page still.
    <MotionConfig reducedMotion="user">
      <Seo
        title="USA GeoArena - Guess the Place"
        description="Ten daily questions about NFL, MLB, NBA and NHL stadiums, iconic race tracks and legendary American moments. Click the map, get closer, score up to 1,000 points a day."
        path="/"
      />
      <div className="pb-16 overflow-x-clip">
        {/* The hero: a dark stage with the globe, the same in light and dark mode. */}
        <section className="relative isolate overflow-hidden bg-[#07080f] text-white">
          {/* Light behind the globe, and a fine grid that fades out. */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_45%,rgba(255,71,87,0.22),transparent_70%),radial-gradient(40%_40%_at_15%_10%,rgba(255,176,32,0.12),transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:px-8 lg:pb-24 lg:pt-20">
            {/* The globe. On a phone it sits above the words; on a wide screen beside them. */}
            <div className="relative order-first mx-auto aspect-square w-full max-w-[280px] sm:max-w-[460px] lg:order-last lg:max-w-none">
              <div
                className={`absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a2f4a,#0b0d17_65%)] shadow-[0_0_120px_20px_rgba(255,71,87,0.18)] transition-opacity duration-1000 ${globeReady ? 'opacity-0' : 'opacity-100'}`}
                aria-hidden="true"
              />
              {/* Two orbits around the globe, turning slowly in opposite directions. */}
              <div
                className="pointer-events-none absolute inset-[3%] rounded-full border border-dashed border-white/10 motion-safe:animate-[spin_70s_linear_infinite]"
                aria-hidden="true"
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffb020] shadow-[0_0_14px_3px_rgba(255,176,32,0.8)]" />
              </div>
              <div
                className="pointer-events-none absolute -inset-[3%] hidden rounded-full border border-white/[0.06] motion-safe:animate-[spin_110s_linear_infinite_reverse] sm:block"
                aria-hidden="true"
              >
                <span className="absolute bottom-[14%] left-[6%] h-1.5 w-1.5 rounded-full bg-[#ff4757] shadow-[0_0_12px_3px_rgba(255,71,87,0.8)]" />
              </div>
              {showGlobe && (
                <Suspense fallback={null}>
                  <HeroMapGlobe
                    onReady={() => setGlobeReady(true)}
                    className={`absolute inset-0 [filter:drop-shadow(0_0_70px_rgba(255,71,87,0.35))] transition-opacity duration-1000 ${globeReady ? 'opacity-100' : 'opacity-0'}`}
                  />
                </Suspense>
              )}
            </div>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative text-center lg:text-left"
            >
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4757] opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4757]" />
                </span>
                USA GeoArena · New round today
              </span>

              <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
                Know the game.
                <br />
                <span className="bg-gradient-to-r from-[#ff4757] via-[#ff7a45] to-[#ffb020] bg-clip-text text-transparent">
                  Find it on the map.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 sm:text-xl lg:mx-0">
                Ten questions a day about American stadiums, race tracks and the moments that made
                them. Click the map, get closer, score more.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full px-8 text-base font-semibold shadow-[0_10px_40px_-10px_rgba(255,71,87,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  <Link to="/daily">
                    <Play className="mr-2 h-5 w-5" />
                    {usaDone ? 'Replay today’s challenge' : 'Play today’s challenge'}
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-full border-white/20 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur hover:bg-white/10 hover:text-white"
                >
                  <Link to="/world">
                    <Globe className="mr-2 h-5 w-5" />
                    {isRegionCompleted('world') ? 'Replay' : 'Play'} the World round
                  </Link>
                </Button>
              </div>

              {/* What brings a player back: the score to beat and the misses to retry. */}
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {previousRound && !isTodayCompleted && (
                  <span className={heroChip}>
                    <Flame className="h-4 w-4 text-[#ff7a45]" />
                    {formatDayLabel(previousRound.date, todayKey())} you scored{' '}
                    <strong className="text-white">{formatPoints(previousRound.score)}</strong>. Beat it.
                  </span>
                )}
                {reviewable.length > 0 && (
                  <Link to="/review" className={heroChip}>
                    <Target className="h-4 w-4 text-[#ffb020]" />
                    Review {reviewable.length} question{reviewable.length > 1 ? 's' : ''} you missed
                  </Link>
                )}
              </div>

              {/* Both rounds done: the only thing left to say is when the next one opens. */}
              {usaDone && isRegionCompleted('world') && (
                <div className="mt-6 flex justify-center lg:justify-start">
                  <NextChallengeCountdown />
                </div>
              )}

              <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:mx-0">
                {HERO_FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dt className="sr-only">{fact.label}</dt>
                    <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{fact.value}</dd>
                    <dd className="mt-1 text-xs text-white/55 sm:text-sm">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* The dark stage melts into the page below. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-black/20"
            aria-hidden="true"
          />
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* The streak at stake, the day's missions and the level - the three
              reasons to play today and to come back tomorrow. */}
          <div className="relative z-10 mx-auto mt-10 max-w-5xl space-y-4">
            <StreakBanner />
            <div className="grid items-start gap-4 md:grid-cols-2">
              <MissionsCard />
              <XpBar />
            </div>
          </div>

          {/* The player's own numbers. */}
          <Reveal className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { icon: Flame, tint: 'text-orange-500 bg-orange-500/10', value: <CountUp value={streak} />, label: 'Day streak' },
              { icon: Trophy, tint: 'text-amber-500 bg-amber-500/10', value: <CountUp value={totalScore} format={formatPoints} />, label: 'Total score' },
              { icon: BarChart3, tint: 'text-blue-500 bg-blue-500/10', value: <CountUp value={bestScore} format={formatPoints} />, label: 'Best score' },
              { icon: Award, tint: 'text-violet-500 bg-violet-500/10', value: <CountUp value={gamesPlayed} />, label: 'Rounds played' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-2xl border border-gray-200/80 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.tint}`}>
                  <stat.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-2xl font-bold leading-none tracking-tight text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-white/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </Reveal>

          {/* The map of the country, with every American place the game asks about. */}
          <section ref={usaRef} className="mt-24">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#07080f] px-5 py-10 text-white sm:px-10 sm:py-14">
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_75%_55%,rgba(255,71,87,0.25),transparent_70%),radial-gradient(35%_45%_at_10%_0%,rgba(255,176,32,0.14),transparent_70%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                aria-hidden="true"
              />
              <div className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.6fr]">
                <Reveal className="text-center lg:text-left">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#ff8a95]">The board</p>
                  <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
                    Every ground in America.{' '}
                    <span className="bg-gradient-to-r from-[#ff4757] via-[#ff7a45] to-[#ffb020] bg-clip-text text-transparent">
                      One map.
                    </span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-white/70 lg:mx-0">
                    Each light is a place the game can ask you to find. Learn them here, then find
                    them without the names.
                  </p>
                  <ul className="mx-auto mt-6 max-w-md space-y-3 text-left lg:mx-0">
                    {USA_POINTS.map((point) => (
                      <li key={point.text} className="flex items-center gap-3 text-sm text-white/80 sm:text-base">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                          <point.icon className="h-4 w-4 text-[#ffb020]" />
                        </span>
                        {point.text}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                    <Button asChild size="lg" className="h-12 rounded-full px-6 font-semibold">
                      <Link to="/daily">
                        <Play className="mr-2 h-4 w-4" />
                        Find them today
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-12 rounded-full border-white/20 bg-white/5 px-6 font-semibold text-white hover:bg-white/10 hover:text-white"
                    >
                      <Link to="/venues">
                        <MapPin className="mr-2 h-4 w-4" />
                        Venue guides
                      </Link>
                    </Button>
                  </div>
                </Reveal>

                <div className="min-w-0">
                  {showUsa ? (
                    <Suspense fallback={<UsaMapPlaceholder />}>
                      <UsaVenueMap />
                    </Suspense>
                  ) : (
                    <UsaMapPlaceholder />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* The ways to play, as a bento grid with the daily round up front. */}
          <section className="mt-24">
            <Reveal>
              <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-primary">Ways to play</p>
              <h2 className="mt-2 text-balance text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                One map. Six ways to play.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-white/65">
                Play the round of the day, take on a rival, or make your own and send it to your group.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(190px,auto)] lg:grid-cols-3">
              {MODE_CARDS.map((mode, index) => {
                const featured = index === 0;
                return (
                  <Reveal key={mode.to} delay={(index % 3) * 0.07} className={`${mode.span} ${featured ? 'md:col-span-2' : ''}`}>
                    <TiltCard className="h-full rounded-3xl">
                      <Link
                        to={mode.to}
                        onClick={() => trackEvent(ANALYTICS_EVENTS.modeSelect, { mode: mode.title, to: mode.to })}
                        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7 ${
                          featured
                            ? 'border-transparent bg-[#0b0d17] text-white shadow-[0_30px_80px_-30px_rgba(255,71,87,0.55)]'
                            : 'border-gray-200/80 bg-white/85 shadow-sm backdrop-blur hover:border-gray-300 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20'
                        }`}
                      >
                        {featured && (
                          <>
                            <div
                              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,71,87,0.45),transparent_65%)] transition-transform duration-700 group-hover:scale-110"
                              aria-hidden="true"
                            />
                            {/* A few pins on a faint map grid. */}
                            <div
                              className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:36px_36px]"
                              aria-hidden="true"
                            />
                            {[
                              'right-[18%] top-[30%]',
                              'right-[34%] top-[52%]',
                              'right-[10%] top-[62%]',
                            ].map((place, pin) => (
                              <MapPin
                                key={place}
                                className={`pointer-events-none absolute hidden h-8 w-8 text-[#ff4757] drop-shadow-[0_0_12px_rgba(255,71,87,0.8)] lg:block ${place}`}
                                style={{ animation: `bounce 2.4s ${pin * 0.4}s infinite` }}
                                aria-hidden="true"
                              />
                            ))}
                          </>
                        )}
                        <div className="relative flex items-start justify-between gap-3">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${mode.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 ${featured ? 'h-14 w-14' : ''}`}
                          >
                            <mode.icon className={`${featured ? 'h-7 w-7' : 'h-6 w-6'} text-white`} />
                          </span>
                          {mode.badge && (
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                featured ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white/80'
                              }`}
                            >
                              {mode.badge}
                            </span>
                          )}
                        </div>
                        <div className={`relative mt-auto ${featured ? 'pt-16 lg:max-w-md' : 'pt-6'}`}>
                          <h3
                            className={`font-bold tracking-tight ${
                              featured ? 'text-3xl sm:text-4xl' : 'text-xl text-gray-900 dark:text-white'
                            }`}
                          >
                            {mode.title}
                          </h3>
                          <p className={`mt-2 ${featured ? 'text-white/70 sm:text-lg' : 'text-sm text-gray-600 dark:text-white/65'}`}>
                            {mode.description}
                          </p>
                          <span
                            className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
                              featured ? 'text-white' : 'text-primary'
                            }`}
                          >
                            {featured && usaDone ? 'Replay today' : 'Play now'}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>

            {/* A round of one sport, for the fan of one game. */}
            <Reveal className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-gray-200/80 bg-white/70 p-5 backdrop-blur sm:flex-row dark:border-white/10 dark:bg-white/5">
              <div className="text-center sm:text-left">
                <p className="font-bold text-gray-900 dark:text-white">One sport only?</p>
                <p className="text-sm text-gray-600 dark:text-white/65">Ten grounds of a single sport, new every day.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SPORT_ROUNDS.map((sport) => (
                  <Link
                    key={sport.to}
                    to={sport.to}
                    onClick={() => trackEvent(ANALYTICS_EVENTS.modeSelect, { mode: `${sport.label} round`, to: sport.to })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <span aria-hidden="true">{sport.emoji}</span>
                    {sport.label}
                  </Link>
                ))}
              </div>
            </Reveal>
          </section>

          {/* How a round works, in three steps. */}
          <section className="mt-28">
            <Reveal>
              <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-primary">How it works</p>
              <h2 className="mt-2 text-balance text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                Two minutes a day. One leaderboard.
              </h2>
            </Reveal>
            <div className="relative mt-12 grid gap-4 md:grid-cols-3">
              <div
                className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block"
                aria-hidden="true"
              />
              {STEPS.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.1} className="relative text-center">
                  <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-gray-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
                    <step.icon className="h-8 w-8 text-primary" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white dark:bg-white dark:text-gray-900">
                      {index + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-gray-600 dark:text-white/65">{step.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* The last ask, before the newsletter. */}
          <Reveal className="mt-28">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#07080f] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_120%,rgba(255,71,87,0.45),transparent_70%)]"
                aria-hidden="true"
              />
              <Sparkles className="mx-auto h-8 w-8 text-[#ffb020]" />
              <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
                Today’s ten places are waiting.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Same questions for everyone. See where you land against the rest of the country.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-14 rounded-full px-8 text-base font-semibold">
                  <Link to="/daily">
                    <Play className="mr-2 h-5 w-5" />
                    {usaDone ? 'Replay today’s challenge' : 'Play today’s challenge'}
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-full border-white/20 bg-white/5 px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/leaderboard">
                    <Trophy className="mr-2 h-5 w-5" />
                    See the leaderboard
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Newsletter - a softer, inline placement below the game modes. The
            stronger ask happens at the end of a finished round. */}
        {NEWSLETTER_ENABLED && (
          <Reveal className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div id="newsletter" className="scroll-mt-24 rounded-3xl border border-gray-200/80 bg-white/70 px-6 py-6 backdrop-blur sm:flex sm:items-center sm:gap-6 dark:border-white/10 dark:bg-white/5">
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{NEWSLETTER_COPY.heading}</h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-white/65">{NEWSLETTER_COPY.subheading}</p>
              </div>
              <NewsletterSignup variant="inline" source="home" className="mt-4 sm:mt-0 sm:w-96" />
            </div>
          </Reveal>
        )}

        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSlot slot="home" className="pb-8" />
        </div>

        {/* Streak Reward Modal */}
        {showStreakReward && streak > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowStreakReward(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full"
            >
              <Card className="border-4 border-orange-300 rounded-3xl shadow-2xl bg-gradient-to-br from-orange-50 to-yellow-50">
                <CardContent className="p-8 text-center">
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-9xl mb-6"
                  >
                    🔥
                  </motion.div>
                  <h2 className="text-5xl md:text-6xl font-script font-bold text-gray-800 mb-4">
                    {streak} Day Streak!
                  </h2>
                  <p className="text-gray-600 text-lg mb-6">
                    You&apos;re on fire! Keep playing daily to maintain your streak.
                  </p>

                  {streakMultiplier(streak) > 1 && (
                    <div className="mb-6 p-5 bg-yellow-100 border-2 border-yellow-300 rounded-2xl">
                      <Sparkles className="w-8 h-8 mx-auto mb-3 text-yellow-600" />
                      <p className="text-xl font-bold text-yellow-800">
                        Your XP counts ×{streakMultiplier(streak)}
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={() => setShowStreakReward(false)}
                    size="lg"
                    className="rounded-full w-full"
                  >
                    Continue
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
};

export default Index;
