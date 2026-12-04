/**
 * The globe behind the home page's title.
 *
 * It is the same map the world round is played on: the same library, the
 * same style the player picked (or the one that follows the theme) and the
 * same air around it. What the visitor sees here is what they will click on.
 * The place names are left off, as they are while a question is open.
 *
 * On it the game plays itself, one question at a time, the way a round goes:
 * the question comes up, a guess drops on the map, the red dashed line runs
 * from the guess to the real place, the green pin lands and the points for
 * that guess are shown. Then the next question.
 *
 * Every few questions the globe turns to the United States and comes down
 * over it. The American places the game asks about light up from west to
 * east, the line hops from one to the next, and then the globe rises again
 * and the round goes on.
 *
 * It cannot be dragged or zoomed - it is a picture, not a control - so
 * scrolling the page past it is never caught by the map.
 *
 * It is loaded only by the home page and only after it has painted (see the
 * lazy import there). The demo pauses while it is off screen, and a visitor
 * who asks the system for less motion gets one finished question standing
 * still.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Map, { Marker, type MapRef } from 'react-map-gl/maplibre';
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';

import { getMapStyleSource } from '@/lib/map-styles';
import { useMapStyle } from '@/hooks/useMapStyle';
import { useMapOptions } from '@/hooks/useMapOptions';
import { applyAtmosphere } from '@/lib/map-atmosphere';
import { arcCoordinates, toLineFeature, toPointFeature } from '@/lib/map-framing';
import { calculateDistance, calculateScore } from '@/lib/game-data';
import { questionPool } from '@/lib/question-pool';
import type { Question } from '@/lib/question-types';
import { VENUE_KIND, venuePlace, type Venue } from '@/lib/venues';
import { AMERICAN_VENUES, USA_BOUNDS, venueDots } from '@/lib/usa-board';

/** Where the globe opens: the United States, where most questions are. */
const START = { lng: -97, lat: 30 };
const LINE_ID = 'hero-line';
const HEAD_ID = 'hero-line-head';
/** The colour of the game's guess-to-answer line. */
const LINE_COLOUR = '#ef4444';
/** How many questions make a round. */
const ROUND_LENGTH = 10;

/** When each step of a question happens, in milliseconds from its start. */
const TURN_MS = 1600;
const GUESS_AT = 2400;
const LINE_AT = 3100;
const LINE_TRAVEL_MS = 750;
const NEXT_AT = 7200;

/** After this many questions the globe goes down over the United States. */
const USA_EVERY = 3;
const DOTS_ID = 'hero-usa-dots';
/** When each step over the United States happens, in milliseconds. */
const DIVE_MS = 2600;
const SWEEP_MS = 2000;
const TOUR_AT = DIVE_MS + SWEEP_MS + 200;
const TOUR_STOPS = 3;
const STOP_MS = 2800;
const RISE_MS = 2400;
const RISE_AT = TOUR_AT + TOUR_STOPS * STOP_MS;

type Coordinate = [number, number];
type Phase = 'ask' | 'guess' | 'reveal';
type Mode = 'world' | 'usa';

interface DemoStep {
  question: Question;
  guess: Coordinate;
  distance: number;
  points: number;
  number: number;
  total: number;
}

/**
 * A guess somewhere near the real place, the way a fair player guesses:
 * mostly within a few hundred kilometres, now and then a long way off.
 */
function nearbyGuess(question: Question): Coordinate {
  const km = Math.random() < 0.8 ? 40 + Math.random() * 600 : 800 + Math.random() * 1500;
  const bearing = Math.random() * Math.PI * 2;
  const lat = Math.max(-70, Math.min(70, question.lat + (km / 111) * Math.cos(bearing)));
  const lng = question.lng + ((km / 111) * Math.sin(bearing)) / Math.cos((question.lat * Math.PI) / 180);
  return [lng, lat];
}

function nextStep(previous: DemoStep | null): DemoStep {
  let question = questionPool[Math.floor(Math.random() * questionPool.length)];
  if (previous && question.id === previous.question.id) {
    question = questionPool[(questionPool.indexOf(question) + 1) % questionPool.length];
  }
  const guess = nearbyGuess(question);
  const distance = calculateDistance(guess[1], guess[0], question.lat, question.lng);
  const points = calculateScore(distance);
  const newRound = !previous || previous.number >= ROUND_LENGTH;
  return {
    question,
    guess,
    distance,
    points,
    number: newRound ? 1 : previous.number + 1,
    total: newRound ? points : previous.total + points,
  };
}

/**
 * The zoom at which the whole sphere fits the box with a little room to spare.
 * The globe's circumference is 512 · 2^zoom pixels.
 */
function fittingZoom(width: number, height: number): number {
  const diameter = Math.min(width, height) * 0.9;
  return Math.log2((diameter * Math.PI) / 512);
}

/** A few places for the tour over the country, none the same. */
function tourStops(): Venue[] {
  const pool = [...AMERICAN_VENUES];
  const stops: Venue[] = [];
  while (stops.length < TOUR_STOPS && pool.length > 0) {
    stops.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return stops;
}

/** Where the camera sits so the whole country fills the round window. */
function usaCamera(map: MapLibreMap, size: number) {
  const side = size * 0.12;
  const upDown = size * 0.24;
  return map.cameraForBounds(USA_BOUNDS, {
    padding: { left: side, right: side, top: upDown, bottom: upDown },
  });
}

/** The places and the line, painted like the line in the game. A new style drops them. */
function addLine(map: MapLibreMap) {
  if (map.getSource(LINE_ID)) return;
  const empty = { type: 'FeatureCollection' as const, features: [] };
  map.addSource(DOTS_ID, { type: 'geojson', data: empty });
  // A soft glow under each place, then the place itself: red for the
  // grounds, amber for the moments.
  map.addLayer({
    id: `${DOTS_ID}-glow`,
    type: 'circle',
    source: DOTS_ID,
    paint: {
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 7, 5, 12],
      'circle-color': ['case', ['==', ['get', 'moment'], 1], '#ffb020', '#ff4757'],
      'circle-blur': 1,
      'circle-opacity': 0.55,
    },
  });
  map.addLayer({
    id: DOTS_ID,
    type: 'circle',
    source: DOTS_ID,
    paint: {
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 2.4, 5, 4.5],
      'circle-color': ['case', ['==', ['get', 'moment'], 1], '#ffb020', '#ff4757'],
      'circle-stroke-width': 1,
      'circle-stroke-color': '#ffffff',
    },
  });
  map.addSource(LINE_ID, { type: 'geojson', data: empty });
  map.addLayer({
    id: LINE_ID,
    type: 'line',
    source: LINE_ID,
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': LINE_COLOUR,
      'line-width': 3,
      'line-dasharray': [1.6, 1.6],
      'line-opacity': 0.9,
    },
  });
  map.addSource(HEAD_ID, { type: 'geojson', data: empty });
  map.addLayer({
    id: HEAD_ID,
    type: 'circle',
    source: HEAD_ID,
    paint: {
      'circle-radius': 5,
      'circle-color': LINE_COLOUR,
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff',
    },
  });
}

/** Draws the line as far as `progress` (0 to 1), or clears it for `null`. */
function drawLine(map: MapLibreMap, arc: Coordinate[] | null, progress: number) {
  const line = map.getSource(LINE_ID) as GeoJSONSource | undefined;
  const head = map.getSource(HEAD_ID) as GeoJSONSource | undefined;
  if (!line || !head) return;
  const empty = { type: 'FeatureCollection' as const, features: [] };
  if (!arc) {
    line.setData(empty);
    head.setData(empty);
    return;
  }
  const part = arc.slice(0, Math.max(2, Math.ceil(arc.length * progress)));
  line.setData(toLineFeature(part));
  // The dot rides the line and is gone once it has arrived, as in the game.
  head.setData(progress < 1 ? toPointFeature(part[part.length - 1]) : empty);
}

function Pin({ colour }: { colour: string }) {
  return (
    <motion.div
      initial={{ scale: 0, y: -26, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 520, damping: 15 }}
      className={`w-7 h-7 ${colour} rounded-full border-[3px] border-white shadow-lg flex items-center justify-center`}
    >
      <MapPin className="w-4 h-4 text-white" />
    </motion.div>
  );
}

interface HeroMapGlobeProps {
  className?: string;
  /** Called once the map has drawn its first frame. */
  onReady?: () => void;
}

export default function HeroMapGlobe({ className, onReady }: HeroMapGlobeProps) {
  const mapRef = useRef<MapRef>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const { mapStyleId } = useMapStyle();
  const { options: mapOptions } = useMapOptions();

  const [step, setStep] = useState<DemoStep>(() => nextStep(null));
  const [phase, setPhase] = useState<Phase>('ask');
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>('world');
  const modeRef = useRef<Mode>('world');
  modeRef.current = mode;
  /** How many places are lit over the country, and the one the tour is on. */
  const [lit, setLit] = useState(0);
  const [stop, setStop] = useState<{ venue: Venue; arrived: boolean } | null>(null);
  // The line and the places as they are drawn now, so a new style can put them back.
  const lineRef = useRef<{ arc: Coordinate[] | null; progress: number }>({ arc: null, progress: 0 });
  const edgeRef = useRef<number | null>(null);

  const fit = useCallback(() => {
    const map = mapRef.current?.getMap();
    const box = boxRef.current;
    if (!map || !box) return;
    if (modeRef.current === 'usa') {
      const camera = usaCamera(map, Math.min(box.clientWidth, box.clientHeight));
      if (camera) map.jumpTo(camera);
      return;
    }
    map.setZoom(fittingZoom(box.clientWidth, box.clientHeight));
  }, []);

  // The map is made a moment after the first render, so the effects below
  // wait for it: this number changes once it has loaded.
  const [loaded, setLoaded] = useState(0);

  // The air and the line go on again whenever the style changes. The place
  // names stay off, as they are while a question is open.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const apply = () => {
      applyAtmosphere(map, mapOptions.atmosphere);
      // No names at all: not the places, not the seas.
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') map.setLayoutProperty(layer.id, 'visibility', 'none');
      }
      addLine(map);
      drawLine(map, lineRef.current.arc, lineRef.current.progress);
      const edge = edgeRef.current;
      (map.getSource(DOTS_ID) as GeoJSONSource | undefined)?.setData(
        venueDots(edge === null ? [] : AMERICAN_VENUES, edge ?? 0),
      );
    };
    if (map.isStyleLoaded()) apply();
    map.on('style.load', apply);
    return () => {
      map.off('style.load', apply);
    };
  }, [mapOptions.atmosphere, loaded]);

  // The demo runs only while the globe is on the screen. A page opened in a
  // background tab starts it once the tab is brought forward.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(box);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // One question: the globe turns to it, the guess drops, the line runs, the
  // answer lands, and then the next one.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !loaded || mode !== 'world') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { question, guess } = step;
    const answer: Coordinate = [question.lng, question.lat];
    const arc = arcCoordinates(guess, answer);
    const setLine = (progress: number, shown = true) => {
      lineRef.current = { arc: shown ? arc : null, progress };
      drawLine(map, lineRef.current.arc, progress);
    };
    const centre: Coordinate = [(guess[0] + answer[0]) / 2, (guess[1] + answer[1]) / 2 - 8];

    if (reduceMotion) {
      map.jumpTo({ center: centre });
      setLine(1);
      setPhase('reveal');
      return;
    }
    if (!visible) return;

    setPhase('ask');
    setLine(0, false);
    map.easeTo({ center: centre, duration: TURN_MS, easing: (t) => 1 - (1 - t) ** 3 });

    let frame = 0;
    const timers = [
      window.setTimeout(() => setPhase('guess'), GUESS_AT),
      window.setTimeout(() => {
        const start = performance.now();
        const run = (time: number) => {
          const t = Math.min(1, (time - start) / LINE_TRAVEL_MS);
          setLine(1 - (1 - t) ** 2);
          if (t < 1) frame = requestAnimationFrame(run);
          else setPhase('reveal');
        };
        frame = requestAnimationFrame(run);
      }, LINE_AT),
      window.setTimeout(() => {
        // Every few questions, down over the country before the next one.
        if (step.number % USA_EVERY === 0 && step.number < ROUND_LENGTH) setMode('usa');
        else setStep((previous) => nextStep(previous));
      }, NEXT_AT),
    ];
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      cancelAnimationFrame(frame);
      map.stop();
    };
  }, [step, visible, loaded, mode]);

  // Over the country: down to it, the places light up from west to east, the
  // line hops from one to the next, and back up to the globe.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    const box = boxRef.current;
    if (!map || !box || !loaded || mode !== 'usa' || !visible) return;
    const setEdge = (edge: number | null) => {
      edgeRef.current = edge;
      (map.getSource(DOTS_ID) as GeoJSONSource | undefined)?.setData(
        venueDots(edge === null ? [] : AMERICAN_VENUES, edge ?? 0),
      );
      setLit(edge === null ? 0 : AMERICAN_VENUES.filter((venue) => venue.lng <= edge).length);
    };
    const setLine = (arc: Coordinate[] | null, progress: number) => {
      lineRef.current = { arc, progress };
      drawLine(map, arc, progress);
    };

    setLine(null, 0);
    setEdge(null);
    setStop(null);
    const camera = usaCamera(map, Math.min(box.clientWidth, box.clientHeight));
    if (camera) map.flyTo({ ...camera, duration: DIVE_MS, curve: 1.2, essential: true });

    let frame = 0;
    const animate = (duration: number, onFrame: (t: number) => void, done?: () => void) => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const run = (time: number) => {
        const t = Math.min(1, (time - start) / duration);
        onFrame(t);
        if (t < 1) frame = requestAnimationFrame(run);
        else done?.();
      };
      frame = requestAnimationFrame(run);
    };

    const [[west], [east]] = USA_BOUNDS;
    const stops = tourStops();
    const timers = [
      window.setTimeout(
        () => animate(SWEEP_MS, (t) => setEdge(west + (east - west) * (1 - (1 - t) ** 2))),
        DIVE_MS,
      ),
      ...stops.map((venue, index) =>
        window.setTimeout(() => {
          const previous = stops[index - 1];
          setStop({ venue, arrived: !previous });
          if (!previous) return;
          const arc = arcCoordinates([previous.lng, previous.lat], [venue.lng, venue.lat]);
          animate(
            LINE_TRAVEL_MS,
            (t) => setLine(arc, 1 - (1 - t) ** 2),
            () => setStop({ venue, arrived: true }),
          );
        }, TOUR_AT + index * STOP_MS),
      ),
      window.setTimeout(() => {
        setStop(null);
        setLine(null, 0);
        setEdge(null);
        map.flyTo({
          center: [START.lng, START.lat],
          zoom: fittingZoom(box.clientWidth, box.clientHeight),
          duration: RISE_MS,
          curve: 1.2,
          essential: true,
        });
      }, RISE_AT),
      window.setTimeout(() => {
        setMode('world');
        setStep((previous) => nextStep(previous));
      }, RISE_AT + RISE_MS),
    ];
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      cancelAnimationFrame(frame);
      map.stop();
    };
  }, [mode, visible, loaded]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [fit]);

  const { question, guess } = step;

  return (
    <div ref={boxRef} className={className} aria-hidden="true">
      {/* Over the country the map is seen through a round window. */}
      <div
        className="absolute inset-0 transition-[clip-path] duration-[1400ms] ease-in-out"
        style={{ clipPath: mode === 'usa' ? 'circle(46% at 50% 50%)' : 'circle(75% at 50% 50%)' }}
      >
      <Map
        ref={mapRef}
        initialViewState={{ longitude: START.lng, latitude: START.lat, zoom: 1 }}
        projection="globe"
        mapStyle={getMapStyleSource(mapStyleId)}
        interactive={false}
        renderWorldCopies={false}
        attributionControl={{ compact: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        onLoad={() => {
          fit();
          // The map credit stays folded into its small button, so it does
          // not sit across the globe.
          boxRef.current
            ?.querySelector('.maplibregl-compact-show')
            ?.classList.remove('maplibregl-compact-show');
          setLoaded((count) => count + 1);
          onReady?.();
        }}
      >
        {mode === 'world' && phase !== 'ask' && (
          <Marker key={`guess-${question.id}`} longitude={guess[0]} latitude={guess[1]}>
            <Pin colour="bg-primary" />
          </Marker>
        )}
        {mode === 'world' && phase === 'reveal' && (
          <Marker key={`answer-${question.id}`} longitude={question.lng} latitude={question.lat}>
            <Pin colour="bg-green-500" />
          </Marker>
        )}
        {mode === 'usa' && stop?.arrived && (
          <Marker key={`stop-${stop.venue.slug}`} longitude={stop.venue.lng} latitude={stop.venue.lat}>
            <div className="relative flex items-center justify-center">
              <span className="absolute h-10 w-10 animate-ping rounded-full bg-green-400/40" />
              <Pin colour="bg-green-500" />
            </div>
          </Marker>
        )}
      </Map>
      </div>

      {/* The rim of the round window. */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 shadow-[inset_0_0_60px_20px_rgba(7,8,15,0.55)] transition-opacity duration-700 ${
          mode === 'usa' ? 'opacity-100 delay-700' : 'opacity-0'
        }`}
      />

      {/* The question, as the game puts it above the map. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center px-2">
        <AnimatePresence mode="wait">
          {mode === 'usa' ? (
            <motion.div
              key="usa"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-[92%] rounded-2xl border border-white/15 bg-[#0b0d17]/85 px-3 py-2 text-left shadow-xl backdrop-blur-md sm:px-4 sm:py-3"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#ffb020] sm:text-[11px]">
                Every ground in America
              </p>
              <p className="mt-0.5 text-xs font-semibold leading-snug text-white sm:text-sm">
                <span className="tabular-nums">{lit}</span> places the game can ask you to find
              </p>
              <div className="mt-2 flex items-center gap-3 text-[10px] text-white/60">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ff4757]" /> Grounds
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ffb020]" /> Moments
                </span>
              </div>
            </motion.div>
          ) : (
          <motion.div
            key={question.id}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-[92%] rounded-2xl border border-white/15 bg-[#0b0d17]/85 px-3 py-2 text-left shadow-xl backdrop-blur-md sm:px-4 sm:py-3"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a95] sm:text-[11px]">
              Question {step.number} of {ROUND_LENGTH}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-white sm:text-sm">
              {question.text}
            </p>
            {/* Where the round is: one bar for each question. */}
            <div className="mt-2 flex gap-1" aria-hidden="true">
              {Array.from({ length: ROUND_LENGTH }, (_, index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full ${
                    index < step.number - 1
                      ? 'bg-[#ff4757]'
                      : index === step.number - 1
                        ? 'bg-gradient-to-r from-[#ff4757] to-[#ffb020]'
                        : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* The result of the guess, as the game shows it once the answer lands. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-center px-2">
        <AnimatePresence mode="wait">
          {mode === 'usa' && stop?.arrived && (
            <motion.div
              key={stop.venue.slug}
              initial={{ y: 10, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-[92%] rounded-2xl border border-white/15 bg-[#0b0d17]/85 px-3 py-2 text-left shadow-xl backdrop-blur-md sm:px-4"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff8a95]">
                {VENUE_KIND[stop.venue.category]}
              </p>
              <p className="truncate text-sm font-bold text-white">{stop.venue.name}</p>
              <p className="truncate text-[11px] text-white/60">{venuePlace(stop.venue)}</p>
            </motion.div>
          )}
          {mode === 'world' && phase === 'reveal' && (
            <motion.div
              key={question.id}
              initial={{ y: 10, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b0d17]/85 px-3 py-2 shadow-xl backdrop-blur-md sm:px-4"
            >
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-white/55">Distance</p>
                <p className="text-sm font-bold text-white">
                  {Math.round(step.distance).toLocaleString('en-US')} km
                </p>
              </div>
              <span className="h-7 w-px bg-white/15" aria-hidden="true" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-white/55">Points</p>
                <p className="text-sm font-bold text-[#ffb020]">+{step.points}</p>
              </div>
              <span className="h-7 w-px bg-white/15" aria-hidden="true" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-white/55">Total</p>
                <p className="text-sm font-bold text-white">{step.total}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
