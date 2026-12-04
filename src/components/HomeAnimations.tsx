/**
 * The moving parts of the home page.
 *
 * The home page is the first thing a visitor sees, so it gets the motion: a
 * map behind the title where pins keep dropping onto stadiums, sections that
 * come in as they are scrolled to, numbers that count up and cards that tilt
 * towards the cursor. The game pages stay still - the map is the thing to
 * look at there.
 *
 * Everything is drawn with SVG and framer-motion, which the site already
 * ships, so the home page does not pull in MapLibre or a 3D library to get
 * here. A visitor who asks the system for less motion gets the still version
 * (see the MotionConfig on the page).
 */

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Where the pins drop, as a share of the backdrop's width and height.
 *
 * There are only a few and they keep to the sides, so they liven up the
 * backdrop without landing on the title or the buttons.
 */
const PINS = [
  { x: 0.1, y: 0.35, delay: 0 },
  { x: 0.9, y: 0.25, delay: 1.8 },
  { x: 0.14, y: 0.75, delay: 3.6 },
];

/** One pin: it drops, bounces, sends out a ring and fades away again. */
function DroppingPin({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <div className="absolute" style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
      <motion.span
        className="absolute left-1/2 top-1/2 block h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-400/60"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 0, 1.6], opacity: [0, 0.8, 0] }}
        transition={{ duration: 2.2, delay: delay + 0.5, repeat: Infinity, repeatDelay: 3.3, times: [0, 0.25, 1] }}
      />
      <motion.svg
        viewBox="0 0 24 32"
        className="relative -translate-x-1/2 -translate-y-full h-8 w-6 drop-shadow-md"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: [-80, 0, -6, 0, 0, 0], opacity: [0, 1, 1, 1, 1, 0] }}
        transition={{
          duration: 5.5,
          delay,
          repeat: Infinity,
          times: [0, 0.12, 0.17, 0.22, 0.85, 1],
          ease: 'easeOut',
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`pin-${x}-${y}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path
          d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z"
          fill={`url(#pin-${x}-${y})`}
        />
        <circle cx="12" cy="12" r="4.5" fill="white" />
      </motion.svg>
    </div>
  );
}

/**
 * The backdrop behind the title: a map grid, two slow colour blobs and pins
 * dropping onto it. It drifts and fades as the page is scrolled, so the title
 * seems to sit in front of it.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
      aria-hidden="true"
    >
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <motion.div
          className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl dark:bg-orange-500/15"
          animate={reduceMotion ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl dark:bg-pink-500/15"
          animate={reduceMotion ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Lines of latitude and longitude, fading out towards the edges. */}
        <svg
          className="absolute inset-0 h-full w-full text-orange-300/40 dark:text-orange-300/15 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_95%)]"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="hero-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>

        {!reduceMotion && PINS.map((pin) => <DroppingPin key={`${pin.x}-${pin.y}`} {...pin} />)}
      </motion.div>
    </div>
  );
}

/** Fades and lifts its children in the first time they are scrolled to. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A number that counts up from zero the first time it comes into view.
 *
 * `format` is applied to every frame, so the points keep the same shape as
 * everywhere else on the site while they count.
 */
export function CountUp({
  value,
  format = (n) => String(Math.round(n)),
}: {
  value: number;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: setShown,
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return <span ref={ref}>{format(inView ? shown : reduceMotion ? value : 0)}</span>;
}

/**
 * A card that leans towards the cursor, with a soft light following it.
 *
 * Only a mouse moves it; on a touch screen the card stays flat.
 */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 200, damping: 18 });
  const light = useTransform(
    [px, py],
    ([x, y]: number[]) =>
      `radial-gradient(320px circle at ${x * 100}% ${y * 100}%, rgba(251,146,60,0.18), transparent 70%)`,
  );

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width);
    py.set((event.clientY - box.top) / box.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className ?? ''}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {children}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{ background: light }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
