import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AdSlot from '@/components/AdSlot';
import Seo from '@/components/Seo';
import { VENUES, venueSlug, venuesByCountry } from '@/lib/venues';

/** Every venue guide, grouped by country, with a search box. */
export default function VenueIndex() {
  const [query, setQuery] = useState('');
  const groups = useMemo(() => venuesByCountry(), []);
  const needle = query.trim().toLowerCase();
  const shown = needle
    ? groups
        .map((group) => ({
          ...group,
          venues: group.venues.filter(
            (venue) => venue.name.toLowerCase().includes(needle) || group.country.toLowerCase().includes(needle),
          ),
        }))
        .filter((group) => group.venues.length > 0)
    : groups;

  return (
    <>
      <Seo
        title="Venue Guides"
        description={`Guides to the ${VENUES.length} stadiums, race tracks, ballparks and historic places in USA GeoArena: where they are, what happened there and what the game asks.`}
        path="/venues"
      />
      <div className="min-h-screen page-bg py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <span className="text-4xl">🏟️</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 font-script mb-3">Venue Guides</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every place the game asks about, with its facts, its photograph and the venues nearby -{' '}
              {VENUES.length} guides in {groups.length} countries.
            </p>
          </motion.div>

          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a stadium or a country"
              aria-label="Search venues"
              className="rounded-full pl-10 bg-white"
            />
          </div>

          <div className="space-y-6">
            {shown.map((group) => (
              <Card key={group.country} id={venueSlug(group.country)} className="border-2 border-primary/20 shadow-lg rounded-3xl scroll-mt-24">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-3">
                    {group.country} <span className="text-sm font-medium text-gray-400">{group.venues.length}</span>
                  </h2>
                  <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.venues.map((venue) => (
                      <li key={venue.slug}>
                        <Link to={`/venues/${venue.slug}`} className="text-gray-700 hover:text-primary hover:underline">
                          {venue.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
            {shown.length === 0 && <p className="text-center text-gray-500">No venue matches "{query}".</p>}
          </div>

          <AdSlot slot="inArticle" className="mt-8" />
        </div>
      </div>
    </>
  );
}
