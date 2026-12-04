/**
 * Layout for the game modes.
 *
 * The site header stays visible during a game - the player can always get
 * anywhere, the streak and level are always in sight, and every game page
 * keeps real navigation links in the DOM (a button with an onClick handler
 * is invisible to crawlers).
 *
 * The footer is left out on purpose: the game should own the full height
 * below the header.
 *
 * A partner round (see lib/partners) gets a thin bar with the partner's name
 * and colour. Inside another site's iframe (`embed=1`) the site header goes,
 * so the round is all the partner's page shows.
 */

import { Suspense, useMemo } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '@/components/SiteHeader';
import PageFallback from '@/components/PageFallback';
import { partnerMonogram, syncPartner, type Partner } from '@/lib/partners';

function PartnerBar({ partner, embed }: { partner: Partner; embed: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center justify-between gap-3 px-4 py-2 text-white"
      style={{ backgroundColor: partner.color }}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {partner.logo ? (
          <img src={partner.logo} alt="" className="h-7 w-7 shrink-0 rounded-full bg-white object-contain" />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-black"
            style={{ color: partner.color }}
          >
            {partnerMonogram(partner.name)}
          </span>
        )}
        <p className="truncate text-sm font-semibold">
          Today&apos;s geography round for <span className="font-black">{partner.name}</span>
        </p>
      </div>
      {/* In an iframe the link opens the site in a tab of its own. */}
      <a
        href="/"
        target={embed ? '_blank' : undefined}
        rel={embed ? 'noopener' : undefined}
        className="shrink-0 text-xs font-semibold text-white/85 hover:text-white"
      >
        powered by USA GeoArena
      </a>
    </div>
  );
}

export default function GameLayout() {
  const { search } = useLocation();
  // Read during render, so the partner is kept before any page effect runs.
  const { partner, embed } = useMemo(() => syncPartner(new URLSearchParams(search)), [search]);

  return (
    <div className="h-[100dvh] flex flex-col bg-gray-50">
      {!embed && <SiteHeader />}
      {partner && <PartnerBar partner={partner} embed={embed} />}
      <main className="flex-1 min-h-0 relative">
        {/* The page waits for its code here, so the header stays put. */}
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
