/**
 * The round of one sport: ten soccer grounds, ballparks or race tracks.
 *
 * It is the same for everybody on a day, like the daily round, so a partner
 * that writes about one sport can run it under their name and their readers
 * can compare scores. `?date=` opens an earlier day; a day still to come
 * opens today instead, so tomorrow's round stays a secret.
 */

import { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import DailyChallenge, { type CustomRoundConfig } from '@/components/DailyChallenge';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { shareGrid } from '@/lib/game-data';
import { formatDayLabel, todayKey } from '@/lib/date-utils';
import { getActivePartner, partnerParams } from '@/lib/partners';
import { getSport, getSportRoundForDay, isSportId, sportPath, sportRegion } from '@/lib/sport-rounds';

/** The day in the address, when it is a real day that has come. */
function readDay(search: string, today: string): string {
  const day = new URLSearchParams(search).get('date') ?? '';
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today ? day : today;
}

export default function SportRoundPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const sportParam = useParams().sport;
  const sport = isSportId(sportParam) ? getSport(sportParam) : null;
  const today = todayKey();
  const day = readDay(location.search, today);
  const beatParam = Number(new URLSearchParams(location.search).get('beat'));
  const beat = Number.isFinite(beatParam) && beatParam > 0 ? beatParam : null;

  const questions = useMemo(() => (sport ? getSportRoundForDay(day, sport.id) : []), [sport, day]);

  const custom = useMemo<CustomRoundConfig | null>(() => {
    if (!sport) return null;
    const label = `${sport.emoji} ${sport.name} round`;
    return {
      label,
      subtitle: day === today ? 'Today' : formatDayLabel(day, today),
      partnerRound: { day, round: sport.id },
      share: (result) => {
        // A partner's round is shared as theirs, and the friend lands in it too.
        const partner = getActivePartner();
        const params = partner ? partnerParams(partner) : new URLSearchParams();
        params.set('date', day);
        params.set('beat', String(Math.round(result.score)));
        return {
          text:
            `${partner ? `${partner.name}'s ` : ''}${sport.name} round ${sport.emoji}\n` +
            `I scored ${Math.round(result.score)} in USA GeoArena\n` +
            `${shareGrid(result.answers)}\nCan you beat me?`,
          url: `${window.location.origin}${sportPath(sport.id)}?${params.toString()}`,
        };
      },
    };
  }, [sport, day, today]);

  if (!sport || !custom || questions.length === 0) {
    return (
      <>
        <Seo title="Sport round" description="A daily round of the grounds of one sport." path="/round" />
        <div className="h-full overflow-y-auto flex items-center justify-center page-bg p-4">
          <div className="text-center max-w-md">
            <div className="text-7xl mb-6">🏟️</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-[Caveat] mb-3">
              There is no round for that sport
            </h2>
            <p className="text-gray-600 mb-8">Try today’s round of stadiums instead.</p>
            <Button onClick={() => navigate('/daily')} size="lg" className="rounded-full font-semibold">
              Play today’s round
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title={`${sport.name} round`}
        description={`Ten ${sport.name.toLowerCase()} venues a day. Can you find them on the map?`}
        path={sportPath(sport.id)}
      />
      <DailyChallenge
        key={`${sport.id}-${day}`}
        questions={questions}
        region={sportRegion(questions)}
        challengeScore={beat}
        custom={custom}
        onBack={() => navigate('/')}
      />
    </>
  );
}
