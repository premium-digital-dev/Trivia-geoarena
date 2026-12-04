/**
 * Application shell: sticky category navigation + page content + footer.
 *
 * The header owns the game modes; the footer owns the company and legal
 * pages. The two never repeat each other, so there is only ever one obvious
 * place to look for either.
 */

import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import PageFallback from '@/components/PageFallback';
import SiteHeader from '@/components/SiteHeader';
import AdSlot from '@/components/AdSlot';
import { FOOTER_LINKS, BRAND_NAME } from '@/lib/site-content';
import { resetOnboarding } from '@/lib/onboarding';
import { openPrivacySettings } from '@/lib/ads';
import BrandIcon from '@/components/BrandIcon';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col page-bg">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot slot="footer" className="py-6" />
      </div>
      {/* A dark footer, the same stage as the home page hero, in both themes. */}
      <footer className="relative isolate overflow-hidden bg-[#07080f] text-white/60">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#ff4757]/60 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
              <div className="flex items-center gap-2.5">
                <BrandIcon className="w-9 h-9" />
                <p className="text-lg font-extrabold tracking-tight text-white">{BRAND_NAME}</p>
              </div>
              <p className="max-w-xs text-sm">
                Guess the place. Build your streak. Beat the world.
              </p>
            </div>
            <nav
              aria-label="Company and legal"
              className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-3 text-sm md:max-w-xl"
            >
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
            <p>© 2026 GeoArena.com. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <button
                onClick={() => {
                  resetOnboarding();
                  window.dispatchEvent(new Event('geoarena:open-onboarding'));
                }}
                className="hover:text-white transition-colors"
              >
                How to play
              </button>
              <button
                onClick={openPrivacySettings}
                className="hover:text-white transition-colors"
              >
                Privacy settings
              </button>
              <a
                href="https://www.pexels.com"
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-white transition-colors"
              >
                Some photos provided by Pexels
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
