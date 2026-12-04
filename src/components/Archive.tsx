import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, ArrowLeft, Play, Lock, RotateCcw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import FadeImage from '@/components/FadeImage';
import { useGameStore } from '@/lib/game-store';
import { formatDayLabel, parseDateKey, todayKey } from '@/lib/date-utils';
import { formatPoints, getDailyQuestionsForDay } from '@/lib/game-data';
import { DEFAULT_REGION, getRegion, REGIONS, type RegionId } from '@/lib/regions';
import type { Question } from '@/lib/question-types';

interface ArchiveProps {
  /** Which region's results are shown. */
  region?: RegionId;
  onBack?: () => void;
  onSelectDate: (date: string) => void;
  /** Called when the player picks a different region. */
  onSelectRegion?: (region: RegionId) => void;
}

/**
 * Asks Wikimedia for a smaller copy of a picture.
 *
 * The question pictures are 1280 pixels wide, which is a lot to download for a
 * tile a quarter of the screen across. Commons serves the same file at a set
 * of standard widths, so only the width in the address changes.
 */
function thumbnail(url: string, width: 500 | 960): string {
  if (!url.includes('wikimedia.org')) return url;
  return url.replace(/\/1280px-/, `/${width}px-`);
}

/**
 * The size of each tile in the mosaic.
 *
 * Today is the big one. After it the pattern repeats every seven days, with a
 * tall tile and a wide one in among the squares, so the grid reads as a wall
 * of photographs rather than a table. `grid-flow-dense` fills the gaps.
 */
function tileSize(index: number): string {
  if (index === 0) return 'col-span-2 row-span-2';
  const step = index % 7;
  if (step === 3) return 'row-span-2';
  if (step === 5) return 'col-span-2';
  return '';
}

export default function Archive({ region = DEFAULT_REGION, onBack, onSelectDate, onSelectRegion }: ArchiveProps) {
  const { getArchive } = useGameStore();
  const today = todayKey();
  const regionConfig = getRegion(region);

  // Real history - the archive used to show random mock scores.
  const entries = getArchive(30, region);

  // One picture per day, from that day's own round, and its first question as
  // a teaser - the question names no answer, so it is safe on an unplayed day.
  const rounds = useMemo(() => {
    const byDay = new Map<string, { picture?: NonNullable<Question['image']>; question?: string }>();
    for (const entry of entries) {
      const questions = getDailyQuestionsForDay(entry.date, region);
      byDay.set(entry.date, {
        picture: questions.find((question) => question.image)?.image,
        question: questions[0]?.text,
      });
    }
    return byDay;
    // The days only change with the region and the calendar day.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, today]);

  const playedCount = entries.filter((entry) => entry.completed).length;

  return (
    <div className="min-h-screen page-bg py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.header
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          {onBack && (
            <Button variant="ghost" onClick={onBack} className="mb-4 -ml-3 rounded-full">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold font-script text-gray-900">
                Archive
              </h1>
              <p className="mt-2 text-gray-600">
                {playedCount} of {entries.length} days played · replay any past challenge
              </p>
            </div>

            {/* The archive holds one result per day per region, so the region
                has to be picked here as well. Plain words, not buttons: the
                photographs are what the page is about. */}
            {onSelectRegion && (
              <nav aria-label="Region" className="flex flex-wrap gap-x-5 gap-y-1">
                {REGIONS.map((item) => {
                  const active = item.id === region;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelectRegion(item.id)}
                      aria-pressed={active}
                      className={`border-b-2 pb-0.5 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-primary text-gray-900'
                          : 'border-transparent text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </nav>
            )}
          </div>
          <p className="sr-only">Showing the {regionConfig.label.toLowerCase()} round</p>
        </motion.header>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[170px] grid-flow-dense gap-3">
          {entries.map((entry, index) => {
            const isToday = entry.date === today;
            const label = formatDayLabel(entry.date, today);
            const shortDate = parseDateKey(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const { picture, question } = rounds.get(entry.date) ?? {};
            const big = index === 0;
            const action = entry.completed ? 'Replay' : 'Play';

            return (
              <motion.button
                key={entry.date}
                type="button"
                disabled={entry.locked}
                onClick={() => onSelectDate(entry.date)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.025, 0.5) }}
                aria-label={`${action} ${label}`}
                className={`group relative overflow-hidden rounded-2xl bg-gray-200 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 disabled:cursor-not-allowed ${tileSize(index)}`}
              >
                {picture && (
                  // A day not played yet keeps its photograph blurred: the
                  // picture is of one of the answers.
                  <FadeImage
                    src={thumbnail(picture.url, big ? 960 : 500)}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      entry.completed ? '' : 'blur-md brightness-90 saturate-50'
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/50" />

                <div className="relative flex h-full flex-col justify-between p-3 md:p-4 text-white">
                  <div>
                    <p className={`font-bold leading-tight ${big ? 'text-2xl md:text-3xl' : 'text-sm md:text-base'}`}>
                      {label}
                    </p>
                    {/* Older days are already called by their date. */}
                    {label !== shortDate && <p className="text-xs text-white/80">{shortDate}</p>}
                    {question && !entry.locked && big && (
                      <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-white/70">Question 1</p>
                    )}
                    {question && !entry.locked && (
                      <p
                        className={`font-medium text-white/95 drop-shadow ${
                          big ? 'mt-1 max-w-md text-base md:text-xl line-clamp-3' : 'mt-2 text-[11px] md:text-xs line-clamp-2'
                        }`}
                      >
                        {question}
                      </p>
                    )}
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <p className={`font-semibold ${big ? 'text-lg' : 'text-xs md:text-sm'}`}>
                      {entry.locked
                        ? 'Locked'
                        : entry.score !== null
                          ? `${formatPoints(entry.score)} pts`
                          : isToday
                            ? 'Today’s round'
                            : 'Not played'}
                    </p>
                    {entry.locked ? (
                      <Lock className="h-4 w-4 shrink-0" />
                    ) : (
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-900 transition-all md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 ${
                          big ? 'md:opacity-100 md:translate-y-0' : ''
                        }`}
                      >
                        {entry.completed ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                        {action}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Info card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="rounded-2xl border-gray-200">
            <CardContent className="p-6 flex items-start gap-4">
              <Trophy className="w-7 h-7 text-primary shrink-0" />
              <div>
                <h3 className="font-bold text-gray-800 text-lg mb-1">How replay works</h3>
                <p className="text-gray-600 text-sm">
                  Every day has the same 10 questions for all players. Replaying a past day
                  updates that day&apos;s score in your archive — it never changes your streak
                  or your total points, so your daily record stays honest. A day you have not
                  played keeps its photo blurred, so it does not give an answer away.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
