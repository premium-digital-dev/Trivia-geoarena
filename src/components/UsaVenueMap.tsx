/**
 * The map of the United States on the home page, with every American place
 * the game asks about.
 *
 * It is the same map as the game's, with the names left off. When it is
 * scrolled to, a band of light runs across the country from west to east and
 * the places come up behind it. Then it tours them: a dashed line runs from
 * one place to the next, the way the line runs from a guess to the answer,
 * and a card tells what the place is, with a link to its guide.
 *
 * It cannot be dragged or zoomed, so scrolling the page past it is never
 * caught by the map. It is loaded only once the visitor is close to it (see
 * the home page), the tour pauses while it is off screen, and a visitor who
 * asks the system for less motion gets every place at once and no tour.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Map, { Marker, type MapRef } from 'react-map-gl/maplibre';
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';

import { getMapStyleSource } from '@/lib/map-styles';
import { useMapStyle } from '@/hooks/useMapStyle';
import { arcCoordinates, toLineFeature, toPointFeature } from '@/lib/map-framing';
import { VENUE_KIND, plainFact, venuePlace, type Venue } from '@/lib/venues';
import { AMERICAN_VENUES, USA_BOUNDS, isMoment, venueDots } from '@/lib/usa-board';

const BOUNDS = USA_BOUNDS;
const DOTS_ID = 'usa-venues';
const LINE_ID = 'usa-tour-line';
const HEAD_ID = 'usa-tour-head';
const LINE_COLOUR = '#ef4444';
/** How long the band of light takes to cross the country. */
const SWEEP_MS = 2400;
/** How long the tour stays on one place. */
const STOP_MS = 4200;
const LINE_TRAVEL_MS = 900;

type Coordinate = [number, number];
type Filter = 'all' | 'stadium' | 'event';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All places' },
  { id: 'stadium', label: 'Stadiums' },
  { id: 'event', label: 'Moments' },
];

const AMERICAN = AMERICAN_VENUES;

function matches(venue: Venue, filter: Filter): boolean {
  if (filter === 'all') return true;
  if (filter === 'stadium') return venue.category === 'stadium' || venue.category === 'club';
  return isMoment(venue);
}

const dotData = venueDots;

function addLayers(map: MapLibreMap) {
  if (map.getSource(DOTS_ID)) return;
  const empty = { type: 'FeatureCollection' as const, features: [] };
  map.addSource(DOTS_ID, { type: 'geojson', data: empty });
  // A soft glow under each place, then the place itself.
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
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 2.6, 5, 4.5],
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
    paint: { 'line-color': LINE_COLOUR, 'line-width': 2.5, 'line-dasharray': [1.6, 1.6], 'line-opacity': 0.9 },
  });
  map.addSource(HEAD_ID, { type: 'geojson', data: empty });
  map.addLayer({
    id: HEAD_ID,
    type: 'circle',
    source: HEAD_ID,
    paint: { 'circle-radius': 4.5, 'circle-color': LINE_COLOUR, 'circle-stroke-width': 2, 'circle-stroke-color': '#ffffff' },
  });
}

function setSource(map: MapLibreMap, id: string, data: Parameters<GeoJSONSource['setData']>[0]) {
  (map.getSource(id) as GeoJSONSource | undefined)?.setData(data);
}

/** The line as far as `progress` (0 to 1), or nothing for `null`. */
function drawLine(map: MapLibreMap, arc: Coordinate[] | null, progress: number) {
  const empty = { type: 'FeatureCollection' as const, features: [] };
  if (!arc) {
    setSource(map, LINE_ID, empty);
    setSource(map, HEAD_ID, empty);
    return;
  }
  const part = arc.slice(0, Math.max(2, Math.ceil(arc.length * progress)));
  setSource(map, LINE_ID, toLineFeature(part));
  setSource(map, HEAD_ID, progress < 1 ? toPointFeature(part[part.length - 1]) : empty);
}

/** A place to go to next, not the one the tour is on. */
function pickNext(pool: Venue[], current: Venue | null): Venue | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];
  let next = pool[Math.floor(Math.random() * pool.length)];
  if (next === current) next = pool[(pool.indexOf(next) + 1) % pool.length];
  return next;
}

export default function UsaVenueMap({ className }: { className?: string }) {
  const mapRef = useRef<MapRef>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const { mapStyleId } = useMapStyle();
  const reduceMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  const [loaded, setLoaded] = useState(0);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  /** How far west to east the places are shown, as a longitude. */
  const [edge, setEdge] = useState(reduceMotion ? BOUNDS[1][0] : BOUNDS[0][0]);
  const [swept, setSwept] = useState(reduceMotion);
  const [stop, setStop] = useState<{ venue: Venue; from: Venue | null; arrived: boolean } | null>(null);
  const lineRef = useRef<{ arc: Coordinate[] | null; progress: number }>({ arc: null, progress: 0 });

  const pool = useMemo(() => AMERICAN.filter((venue) => matches(venue, filter)), [filter]);
  const shownCount = pool.filter((venue) => venue.lng <= edge).length;

  const fit = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    map.fitBounds(BOUNDS, { padding: 12, duration: 0 });
  }, []);

  // The places and the line go on again whenever the style changes, and the
  // names stay off, as they are while a question is open.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const apply = () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') map.setLayoutProperty(layer.id, 'visibility', 'none');
      }
      addLayers(map);
      drawLine(map, lineRef.current.arc, lineRef.current.progress);
    };
    if (map.isStyleLoaded()) apply();
    map.on('style.load', apply);
    return () => {
      map.off('style.load', apply);
    };
  }, [loaded]);

  // The places on the map follow the sweep and the chosen kind.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !loaded) return;
    setSource(map, DOTS_ID, dotData(pool, edge));
  }, [pool, edge, loaded]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), {
      threshold: 0.35,
    });
    observer.observe(box);
    const resize = new ResizeObserver(fit);
    resize.observe(box);
    return () => {
      observer.disconnect();
      resize.disconnect();
    };
  }, [fit]);

  // The band of light, once, the first time the map is in view.
  useEffect(() => {
    if (swept || !visible || !loaded) return;
    const start = performance.now();
    let frame = 0;
    const run = (time: number) => {
      const t = Math.min(1, (time - start) / SWEEP_MS);
      const eased = 1 - (1 - t) ** 2;
      setEdge(BOUNDS[0][0] + (BOUNDS[1][0] - BOUNDS[0][0]) * eased);
      if (t < 1) frame = requestAnimationFrame(run);
      else setSwept(true);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [swept, visible, loaded]);

  // The tour: from one place to the next, while the map is in view.
  useEffect(() => {
    if (!swept || reduceMotion) return;
    if (!stop) {
      const first = pickNext(pool, null);
      if (first) setStop({ venue: first, from: null, arrived: true });
      return;
    }
    if (!visible) return;
    const timer = window.setTimeout(() => {
      const next = pickNext(pool, stop.venue);
      if (next) setStop({ venue: next, from: stop.venue, arrived: false });
    }, stop.arrived ? STOP_MS : STOP_MS + LINE_TRAVEL_MS);
    return () => window.clearTimeout(timer);
  }, [swept, reduceMotion, stop, pool, visible]);

  // The dashed line runs from the last place to the new one.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !loaded || !stop || stop.arrived) return;
    const to: Coordinate = [stop.venue.lng, stop.venue.lat];
    const arc = stop.from ? arcCoordinates([stop.from.lng, stop.from.lat], to) : null;
    const setLine = (progress: number) => {
      lineRef.current = { arc, progress };
      drawLine(map, arc, progress);
    };
    const start = performance.now();
    let frame = 0;
    const run = (time: number) => {
      const t = Math.min(1, (time - start) / LINE_TRAVEL_MS);
      setLine(1 - (1 - t) ** 2);
      if (t < 1) frame = requestAnimationFrame(run);
      else setStop((current) => (current && current.venue === stop.venue ? { ...current, arrived: true } : current));
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [stop, loaded]);

  // A new kind starts the tour again, from a place of that kind.
  const choose = (next: Filter) => {
    if (next === filter) return;
    setFilter(next);
    setStop(null);
    lineRef.current = { arc: null, progress: 0 };
    const map = mapRef.current?.getMap();
    if (map) drawLine(map, null, 0);
  };

  const venue = stop?.venue;
  const fact = venue ? plainFact(venue.facts[0] ?? '') : '';
  const sweepShare = (edge - BOUNDS[0][0]) / (BOUNDS[1][0] - BOUNDS[0][0]);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Show places" className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => choose(option.id)}
              aria-pressed={filter === option.id}
              className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                filter === option.id ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {filter === option.id && (
                <motion.span
                  layoutId="usa-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4757] to-[#ff7a45] shadow-[0_6px_20px_-6px_rgba(255,71,87,0.8)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative">{option.label}</span>
            </button>
          ))}
        </div>
        <p className="text-sm text-white/60" aria-live="polite">
          <span className="font-bold tabular-nums text-white">{shownCount}</span> places on the map
        </p>
      </div>

      <div
        ref={boxRef}
        className="relative mt-4 aspect-[16/11] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d17] shadow-[0_40px_120px_-40px_rgba(255,71,87,0.45)] sm:aspect-[16/10]"
      >
        <Map
          ref={mapRef}
          initialViewState={{ bounds: BOUNDS, fitBoundsOptions: { padding: 12 } }}
          mapStyle={getMapStyleSource(mapStyleId)}
          interactive={false}
          renderWorldCopies={false}
          attributionControl={{ compact: true }}
          style={{ width: '100%', height: '100%' }}
          onLoad={() => {
            fit();
            boxRef.current
              ?.querySelector('.maplibregl-compact-show')
              ?.classList.remove('maplibregl-compact-show');
            setLoaded((count) => count + 1);
          }}
        >
          {venue && (
            <Marker key={venue.slug} longitude={venue.lng} latitude={venue.lat}>
              <div className="relative flex items-center justify-center">
                {stop?.arrived && (
                  <>
                    <span className="absolute h-12 w-12 animate-ping rounded-full bg-[#ff4757]/40" />
                    <span className="absolute h-20 w-20 rounded-full border border-[#ff4757]/40" />
                  </>
                )}
                <motion.div
                  initial={{ scale: 0, y: -26, opacity: 0 }}
                  animate={stop?.arrived ? { scale: 1, y: 0, opacity: 1 } : { scale: 0, y: -26, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 15 }}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-white bg-green-500 shadow-lg"
                >
                  <MapPin className="h-4 w-4 text-white" />
                </motion.div>
              </div>
            </Marker>
          )}
        </Map>

        {/* The band of light that brings the places up. */}
        {!swept && loaded > 0 && (
          <div
            className="pointer-events-none absolute inset-y-0 w-40 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,71,87,0.28)_45%,rgba(255,176,32,0.55)_50%,rgba(255,71,87,0.28)_55%,transparent)] mix-blend-screen"
            style={{ left: `${sweepShare * 100}%` }}
            aria-hidden="true"
          />
        )}

        {/* The edges of the map fade into the stage. */}
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_10px_rgba(7,8,15,0.75)]"
          aria-hidden="true"
        />

        {/* What the place is, and a way into its guide. */}
        <div className="absolute inset-x-3 bottom-3 flex justify-start sm:inset-x-auto sm:left-4 sm:bottom-4 sm:max-w-[min(20rem,60%)]">
          <AnimatePresence mode="wait">
            {venue && stop?.arrived && (
              <motion.div
                key={venue.slug}
                initial={{ y: 14, opacity: 0, scale: 0.97 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full rounded-2xl border border-white/15 bg-[#0b0d17]/85 p-3 text-left shadow-2xl backdrop-blur-md xl:p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a95] sm:text-[11px]">
                  {VENUE_KIND[venue.category]}
                </p>
                <p className="mt-0.5 text-base font-bold leading-snug text-white xl:text-lg">{venue.name}</p>
                <p className="flex items-center gap-1 text-xs text-white/60">
                  <MapPin className="h-3 w-3" />
                  {venuePlace(venue)}
                </p>
                {fact && <p className="mt-1.5 hidden text-sm leading-snug text-white/75 line-clamp-2 xl:block">{fact}</p>}
                <Link
                  to={`/venues/${venue.slug}`}
                  className="group mt-2 inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-[#ffb020]"
                >
                  Open the guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* The key to the colours. */}
        <div className="pointer-events-none absolute right-3 top-3 hidden flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0b0d17]/70 px-3 py-2 text-xs text-white/75 backdrop-blur xl:flex">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff4757] shadow-[0_0_8px_#ff4757]" /> Stadiums and grounds
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffb020] shadow-[0_0_8px_#ffb020]" /> Moments and stories
          </span>
        </div>
      </div>
    </div>
  );
}
