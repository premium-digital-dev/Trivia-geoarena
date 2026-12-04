import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { GameProvider } from "@/lib/game-store";
import { AuthSessionProvider } from "@/lib/auth-session";
import SiteLayout from "@/components/SiteLayout";
import GameLayout from "@/components/GameLayout";
import CookieConsent from "@/components/CookieConsent";
import { GOOGLE_CMP } from "@/lib/ads";
import Onboarding from "@/components/Onboarding";
import ErrorBoundary from "@/components/ErrorBoundary";
import { MissionToasts } from "@/components/DailyProgress";
import Index from "./pages/Index";
import RequireAuth from "@/components/RequireAuth";
import NotFound from "./pages/NotFound";
import PageFallback from "@/components/PageFallback";

// The map-heavy modes pull in MapLibre (~790 kB). Loading them on demand
// keeps the first paint of the home page fast.
const DailyPage = lazy(() => import("./pages/DailyPage"));
const WorldPage = lazy(() => import("./pages/WorldPage"));
const BattlePage = lazy(() => import("./pages/BattlePage"));
const ArchivePage = lazy(() => import("./pages/ArchivePage"));
const ReviewPage = lazy(() => import("./pages/ReviewPage"));
const CreatePage = lazy(() => import("./pages/CreatePage"));
const PlayPage = lazy(() => import("./pages/PlayPage"));
const SportRoundPage = lazy(() => import("./pages/SportRoundPage"));
const TournamentPage = lazy(() => import("./pages/TournamentPage"));
const AdminNewsletter = lazy(() => import("./pages/AdminNewsletter"));
const QuizIndex = lazy(() => import("./pages/QuizIndex"));
const QuizPage = lazy(() => import("./pages/QuizPage"));
const ForNewsletters = lazy(() => import("./pages/ForNewsletters"));
const PartnerReport = lazy(() => import("./pages/PartnerReport"));
// Only the home page is in the first download; every other page, however
// small, comes when it is opened.
const Stats = lazy(() => import("./pages/Stats"));
const Achievements = lazy(() => import("./pages/Achievements"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Pro = lazy(() => import("./pages/Pro"));
const SubmitPage = lazy(() => import("./pages/SubmitPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const VenueIndex = lazy(() => import("./pages/VenueIndex"));
const VenuePage = lazy(() => import("./pages/VenuePage"));

// The daily round is where almost every visit goes next, so its code is
// fetched as soon as the browser is idle. By the time the player clicks Play
// it is already there, and the map opens without a loading screen first. The
// world round sits one click away in the menu, so it comes along too.
if (typeof window !== "undefined") {
  const preload = () => {
    void import("./pages/DailyPage");
    void import("./pages/WorldPage");
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(preload, { timeout: 3000 });
  else setTimeout(preload, 1500);
}

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
    <GameProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-center" richColors />
        <MissionToasts />
        <AuthSessionProvider>
          <BrowserRouter>
            <Suspense fallback={<PageFallback />}>
              <Routes>
              {/* The game modes keep the site header but drop the footer, and
                  they fill the height that is left below the header. */}
              <Route element={<GameLayout />}>
                <Route path="/daily" element={<DailyPage />} />
                <Route path="/world" element={<WorldPage />} />
                <Route path="/battle" element={<RequireAuth><BattlePage /></RequireAuth>} />
                <Route path="/review" element={<RequireAuth><ReviewPage /></RequireAuth>} />
                <Route path="/create" element={<CreatePage />} />
                <Route path="/play" element={<PlayPage />} />
                <Route path="/round/:sport" element={<SportRoundPage />} />
                <Route path="/t/:code" element={<TournamentPage />} />
              </Route>

              {/* Everything else keeps the site header and footer. */}
              <Route element={<SiteLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/archive" element={<ArchivePage />} />
                <Route path="/stats" element={<RequireAuth><Stats /></RequireAuth>} />
                <Route path="/achievements" element={<RequireAuth><Achievements /></RequireAuth>} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/pro" element={<Pro />} />
                <Route path="/quiz" element={<QuizIndex />} />
                <Route path="/quiz/:slug" element={<QuizPage />} />
                <Route path="/venues" element={<VenueIndex />} />
                <Route path="/venues/:slug" element={<VenuePage />} />
                <Route path="/for-newsletters" element={<ForNewsletters />} />
                <Route path="/for-newsletters/report/:slug" element={<PartnerReport />} />
                <Route path="/submit" element={<RequireAuth><SubmitPage /></RequireAuth>} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/admin/newsletter" element={<AdminNewsletter />} />
                {/* Informational pages */}
                <Route path="/about" element={<InfoPage slug="about" />} />
                <Route path="/scoring" element={<InfoPage slug="scoring" />} />
                <Route path="/team" element={<InfoPage slug="team" />} />
                <Route path="/editorial" element={<InfoPage slug="editorial" />} />
                <Route path="/contact" element={<InfoPage slug="contact" />} />
                <Route path="/privacy" element={<InfoPage slug="privacy" />} />
                <Route path="/terms" element={<InfoPage slug="terms" />} />
                <Route path="/do-not-sell" element={<InfoPage slug="do-not-sell" />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
          {/* Google's own message asks instead when it is switched on. */}
          {!GOOGLE_CMP && <CookieConsent />}
          <Onboarding />
        </BrowserRouter>
        </AuthSessionProvider>
      </TooltipProvider>
    </GameProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
