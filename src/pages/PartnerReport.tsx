/**
 * A partner's report: how many of their readers played the round.
 *
 * The numbers are counts of devices, never names. The report opens with the
 * key the partner got on the For newsletters page; it sits after the # of the
 * address, so it is never sent to a server with the page. The short name
 * `sample` shows made-up numbers, so a newsletter can see what it would get.
 */

import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, KeyRound, Loader2 } from 'lucide-react';
import Seo from '@/components/Seo';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cleanSlug, fetchPartnerStats, readReportKey, type PartnerStats } from '@/lib/partners';
import { addDays, formatDayLabel, todayKey } from '@/lib/date-utils';

/** The short name that shows the sample report. */
export const SAMPLE_PARTNER = 'sample';

/** Made-up numbers of a newsletter a few weeks into the pilot. */
function sampleStats(today: string): PartnerStats {
  const opens = [412, 388, 455, 431, 296, 274, 447, 420, 398, 466, 439, 301, 288, 471];
  const days = opens.map((count, index) => ({
    day_key: addDays(today, -index),
    opens: count,
    finishes: Math.round(count * (0.71 + (index % 3) * 0.03)),
  }));
  const total = days.reduce((sum, day) => sum + day.opens, 0);
  return {
    configured: true,
    partner: SAMPLE_PARTNER,
    players: 1284,
    opens: total,
    finishes: days.reduce((sum, day) => sum + day.finishes, 0),
    returning: 806,
    days,
  };
}

function percent(part: number, whole: number): string {
  return whole > 0 ? `${Math.round((part / whole) * 100)}%` : '–';
}

export default function PartnerReport() {
  const slug = cleanSlug(useParams().slug);
  const key = readReportKey(useLocation().hash);
  const isSample = slug === SAMPLE_PARTNER;
  const [stats, setStats] = useState<PartnerStats | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    if (isSample) {
      setStats(sampleStats(todayKey()));
      setState('ready');
      return;
    }
    let cancelled = false;
    setState('loading');
    void fetchPartnerStats(slug, key).then((result) => {
      if (cancelled) return;
      setStats(result);
      setState(result && !result.error ? 'ready' : 'failed');
    });
    return () => {
      cancelled = true;
    };
  }, [slug, key, isSample]);

  const today = todayKey();
  // A refused report comes back without numbers, only the reason.
  const tiles = state === 'ready' && stats
    ? [
        { label: 'Readers who played', value: stats.players.toLocaleString('en-US') },
        { label: 'Rounds opened', value: stats.opens.toLocaleString('en-US') },
        { label: 'Rounds finished', value: stats.finishes.toLocaleString('en-US'), note: `${percent(stats.finishes, stats.opens)} of opened` },
        { label: 'Came back another day', value: stats.returning.toLocaleString('en-US'), note: `${percent(stats.returning, stats.players)} of readers` },
      ]
    : [];
  const busiest = Math.max(1, ...(stats?.days ?? []).map((day) => day.opens));

  return (
    <>
      <Seo title={`Report for ${slug}`} description="How many readers played the partner round." path={`/for-newsletters/report/${slug}`} noIndex />
      <div className="min-h-screen page-bg px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <Button asChild variant="ghost" className="-ml-3 mb-4 rounded-full">
            <Link to="/for-newsletters">
              <ArrowLeft className="mr-2 h-4 w-4" /> For newsletters
            </Link>
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">Report</h1>
          <p className="mt-1 text-gray-600">
            {isSample ? (
              <>A sample, with made-up numbers · every device counts once a day</>
            ) : (
              <>
                Partner <span className="font-semibold text-gray-900">{slug || '–'}</span> · every device counts once a day
              </>
            )}
          </p>
          {isSample && (
            <p className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">
              Sample report
            </p>
          )}

          {state === 'loading' && (
            <div className="mt-10 flex items-center gap-2 text-gray-600">
              <Loader2 className="h-5 w-5 animate-spin" /> Reading the numbers…
            </div>
          )}

          {state === 'failed' && (
            <Card className="mt-8 rounded-2xl border-gray-200">
              <CardContent className="p-6 text-gray-600">
                {stats?.configured === false ? (
                  'Reports are not set up on this deployment.'
                ) : stats?.claimed === false ? (
                  <span className="flex items-start gap-2">
                    <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>
                      This report has no key yet. Get one on the{' '}
                      <Link to="/for-newsletters" className="font-semibold text-primary underline">
                        For newsletters
                      </Link>{' '}
                      page with the same short name.
                    </span>
                  </span>
                ) : stats?.claimed ? (
                  <span className="flex items-start gap-2">
                    <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>
                      {key
                        ? 'This key does not open the report. Check that the whole link was copied.'
                        : 'This report is locked. Open it with the link you got when you asked for the key.'}
                    </span>
                  </span>
                ) : (
                  'The numbers could not be read. Try again in a moment.'
                )}
              </CardContent>
            </Card>
          )}

          {state === 'ready' && stats && (
            <>
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {tiles.map((tile) => (
                  <Card key={tile.label} className="rounded-2xl border-gray-200">
                    <CardContent className="p-4">
                      <p className="text-3xl font-bold tabular-nums text-gray-900">{tile.value}</p>
                      <p className="mt-1 text-sm font-semibold text-gray-700">{tile.label}</p>
                      {tile.note && <p className="text-xs text-gray-500">{tile.note}</p>}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-6 rounded-2xl border-gray-200">
                <CardContent className="p-5">
                  <h2 className="mb-4 font-bold text-gray-900">The last 14 days</h2>
                  {stats.days.length === 0 ? (
                    <p className="text-sm text-gray-600">
                      Nobody has played through this partner yet. Share the round link or the email card and the
                      first plays show up here.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {stats.days.map((day) => (
                        <li key={day.day_key} className="grid grid-cols-[110px_1fr_auto] items-center gap-3 text-sm">
                          <span className="text-gray-700">{formatDayLabel(day.day_key, today)}</span>
                          <span className="h-2.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
                            <span
                              className="block h-full rounded-full bg-primary"
                              style={{ width: `${(day.opens / busiest) * 100}%` }}
                            />
                          </span>
                          <span className="tabular-nums text-gray-600">
                            {day.opens} opened · {day.finishes} finished
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </>
  );
}
