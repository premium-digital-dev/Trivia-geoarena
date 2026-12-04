import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdSlot from '@/components/AdSlot';
import Seo from '@/components/Seo';
import NotFound from '@/pages/NotFound';
import { VENUE_KIND, findVenue, nearbyVenues, plainFact, venuePlace } from '@/lib/venues';

/**
 * The guide to one venue: what it is, the facts, what the game asks about it
 * and the venues closest to it.
 *
 * The build writes the same text into the page for crawlers (see
 * scripts/seo/pages.ts), so both read from `venues.ts`.
 */
export default function VenuePage() {
  const { slug } = useParams();
  const venue = findVenue(slug);
  if (!venue) return <NotFound />;

  const kind = VENUE_KIND[venue.category];
  const facts = venue.facts.map(plainFact).filter(Boolean);
  const american = venue.country === 'United States';
  const image = venue.image;

  return (
    <>
      <Seo
        title={`${venue.name} - ${kind} Guide`}
        description={`${venue.name}, ${venue.country}. ${facts[0] ?? ''}`.trim().slice(0, 160)}
        path={`/venues/${venue.slug}`}
        image={image?.url}
      />
      <div className="min-h-screen page-bg py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <Button asChild variant="ghost" className="mb-6 rounded-full text-gray-700 hover:bg-white/60">
            <Link to="/venues">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All venues
            </Link>
          </Button>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="mb-6"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {kind} · {venue.country}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 font-script mt-1 mb-2">{venue.name}</h1>
            <p className="flex items-center gap-1.5 text-gray-600">
              <MapPin className="h-4 w-4 text-primary" />
              {venuePlace(venue)}
            </p>
          </motion.div>

          {image && (
            <figure className="mb-6">
              <img
                src={image.url.includes('wikimedia.org') ? image.url.replace(/\/1280px-/, '/960px-') : image.url}
                alt={image.alt}
                className="w-full aspect-video object-cover rounded-3xl shadow-xl"
              />
              <figcaption className="mt-2 text-xs text-gray-500">
                Photo:{' '}
                {image.creditUrl ? (
                  <a href={image.creditUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline">
                    {image.credit}
                  </a>
                ) : (
                  image.credit
                )}
                {image.illustrative && ' (illustrative)'}
              </figcaption>
            </figure>
          )}

          <Card className="border-2 border-primary/20 shadow-xl rounded-3xl">
            <CardContent className="p-6 md:p-8 space-y-7">
              {facts.length > 0 && (
                <section>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">Facts</h2>
                  <ul className="space-y-2">
                    {facts.map((fact) => (
                      <li key={fact} className="flex gap-3 text-gray-700 leading-relaxed">
                        <span className="text-primary mt-0.5 shrink-0">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">What the game asks</h2>
                <ul className="space-y-2">
                  {venue.questions.map((question) => (
                    <li key={question} className="flex gap-3 text-gray-700 leading-relaxed">
                      <span className="text-primary mt-0.5 shrink-0">?</span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-5 rounded-full">
                  <Link to={american ? '/daily' : '/world'}>
                    {american ? 'Play the daily USA challenge' : 'Play the world round'}
                  </Link>
                </Button>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">Nearby venues</h2>
                <ul className="divide-y divide-orange-100">
                  {nearbyVenues(venue).map(({ venue: other, km }) => (
                    <li key={other.slug}>
                      <Link
                        to={`/venues/${other.slug}`}
                        className="flex items-center justify-between gap-3 py-2.5 text-gray-700 hover:text-primary"
                      >
                        <span className="font-medium">{other.name}</span>
                        <span className="flex shrink-0 items-center gap-1 text-sm text-gray-500">
                          <Navigation className="h-3.5 w-3.5" />
                          {km.toLocaleString('en-US')} km
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </CardContent>
          </Card>

          <AdSlot slot="inArticle" className="mt-6" />
        </div>
      </div>
    </>
  );
}
