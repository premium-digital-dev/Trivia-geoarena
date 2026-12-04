/**
 * The page for newsletters and local papers.
 *
 * It sells the daily round to a publisher and, on the same page, builds it
 * for them: a name, a colour and a logo give a link, an iframe code, the mail
 * card of today's question, a feed that puts the card in every morning's email
 * and the locked address of their report. Only the report's key is saved;
 * the address carries the rest of the set-up (see lib/partners).
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Check, Copy, KeyRound, Loader2, Mail, MapPin, MonitorPlay, Rss } from 'lucide-react';
import Seo from '@/components/Seo';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CONTACT_EMAIL } from '@/lib/site-content';
import {
  claimPartnerReport,
  cleanColor,
  cleanLogo,
  cleanSlug,
  DEFAULT_PARTNER_COLOR,
  fetchPartnerEmail,
  partnerFeedUrl,
  partnerParams,
  partnerReportPath,
  type Partner,
  type PartnerEmail,
  type PartnerRoundId,
} from '@/lib/partners';

/**
 * The rounds a partner can pick. Kept here rather than read from
 * lib/sport-rounds, which would bring the whole question pool to this page.
 */
const ROUNDS: { id: PartnerRoundId; label: string; path: string }[] = [
  { id: 'usa', label: 'USA', path: '/daily' },
  { id: 'world', label: 'World', path: '/world' },
  { id: 'soccer', label: '⚽ Soccer', path: '/round/soccer' },
  { id: 'baseball', label: '⚾ Baseball', path: '/round/baseball' },
  { id: 'basketball', label: '🏀 Basketball', path: '/round/basketball' },
  { id: 'football', label: '🏈 Football', path: '/round/football' },
  { id: 'racing', label: '🏁 Racing', path: '/round/racing' },
];

const POINTS = [
  {
    icon: MapPin,
    title: 'A round your readers open every day',
    body: 'Ten real places, one map, about three minutes. A new round every morning, with a streak that brings people back.',
  },
  {
    icon: Mail,
    title: 'Drops into the newsletter you already send',
    body: 'Paste one card with today’s question and photo. The button opens the round under your name.',
  },
  {
    icon: BarChart3,
    title: 'Numbers you can show your sponsors',
    body: 'How many readers opened the round, how many finished it and how many came back on another day.',
  },
];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      className="rounded-full"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
      {copied ? 'Copied' : label}
    </Button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-gray-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-500">{hint}</span>}
    </label>
  );
}

export default function ForNewsletters() {
  const [name, setName] = useState('The Morning Pitch');
  const [slugInput, setSlugInput] = useState('');
  const [color, setColor] = useState('#0f766e');
  const [logo, setLogo] = useState('');
  const [region, setRegion] = useState<PartnerRoundId>('usa');
  const [email, setEmail] = useState<PartnerEmail | null>(null);
  const [emailState, setEmailState] = useState<'idle' | 'loading' | 'failed'>('idle');
  const [reportKey, setReportKey] = useState<{ slug: string; key: string } | null>(null);
  const [claimState, setClaimState] = useState<'idle' | 'loading'>('idle');
  const [claimError, setClaimError] = useState('');

  const partner: Partner = useMemo(() => {
    const slug = cleanSlug(slugInput || name) || 'my-newsletter';
    const cleanLogoUrl = cleanLogo(logo);
    return {
      slug,
      name: name.trim() || 'My Newsletter',
      color: cleanColor(color),
      ...(cleanLogoUrl ? { logo: cleanLogoUrl } : {}),
    };
  }, [name, slugInput, color, logo]);

  // An old card would show the old name, so a change clears it.
  useEffect(() => {
    setEmail(null);
    setEmailState('idle');
  }, [partner, region]);

  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  const path = ROUNDS.find((round) => round.id === region)?.path ?? '/daily';
  const link = `${origin}${path}?${partnerParams(partner).toString()}`;
  const embedLink = `${origin}${path}?${partnerParams(partner, { embed: true }).toString()}`;
  const embedCode = `<iframe src="${embedLink.replace(/&/g, '&amp;')}" title="${partner.name.replace(/"/g, '&quot;')} daily round" width="100%" height="720" style="border:0;border-radius:16px;max-width:900px;" loading="lazy" allow="fullscreen"></iframe>`;
  const feedUrl = partnerFeedUrl(origin, partner, region);
  // The key belongs to the short name it was made for.
  const key = reportKey?.slug === partner.slug ? reportKey.key : '';
  const reportLink = `${origin}${partnerReportPath(partner.slug, key)}`;

  async function claimReport() {
    setClaimState('loading');
    setClaimError('');
    const result = await claimPartnerReport(partner.slug);
    setClaimState('idle');
    if (result.key) setReportKey({ slug: partner.slug, key: result.key });
    else setClaimError(result.error ?? 'The key could not be made.');
  }

  async function loadEmail() {
    setEmailState('loading');
    const result = await fetchPartnerEmail(partner, region);
    setEmail(result);
    setEmailState(result ? 'idle' : 'failed');
  }

  return (
    <>
      <Seo
        title="For newsletters"
        description="Put a daily geography round in your newsletter or on your site, under your own name, with numbers you can show your sponsors."
        path="/for-newsletters"
      />
      <div className="min-h-screen page-bg px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <header className="mb-10 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">For newsletters and local papers</p>
            <h1 className="text-4xl font-bold font-script text-gray-900 md:text-6xl">
              A daily geography round, under your name
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Give your readers one more reason to open the email every morning. Your name and colour on the round,
              no advertising of ours, and a report of who played.
            </p>
          </header>

          <div className="mb-12 grid gap-4 md:grid-cols-3">
            {POINTS.map(({ icon: Icon, title, body }) => (
              <Card key={title} className="rounded-2xl border-gray-200">
                <CardContent className="p-5">
                  <Icon className="mb-3 h-6 w-6 text-primary" />
                  <h2 className="mb-1 font-bold text-gray-900">{title}</h2>
                  <p className="text-sm text-gray-600">{body}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <section aria-labelledby="builder" className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <Card className="h-fit rounded-2xl border-gray-200">
              <CardContent className="space-y-4 p-5">
                <h2 id="builder" className="text-xl font-bold text-gray-900">Try it with your name</h2>
                <Field label="Newsletter name">
                  <Input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} />
                </Field>
                <Field label="Short name for the address" hint={`Used in links and your report: ${partner.slug}`}>
                  <Input
                    value={slugInput}
                    onChange={(event) => setSlugInput(event.target.value)}
                    placeholder={cleanSlug(name) || 'my-newsletter'}
                    maxLength={40}
                  />
                </Field>
                <Field label="Colour">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={cleanColor(color)}
                      onChange={(event) => setColor(event.target.value)}
                      className="h-10 w-12 cursor-pointer rounded-md border border-gray-200 bg-white"
                      aria-label="Pick a colour"
                    />
                    <Input value={color} onChange={(event) => setColor(event.target.value)} placeholder={DEFAULT_PARTNER_COLOR} />
                  </div>
                </Field>
                <Field label="Logo address (optional)" hint="A square picture on https works best.">
                  <Input value={logo} onChange={(event) => setLogo(event.target.value)} placeholder="https://…/logo.png" />
                </Field>
                <Field label="Round" hint="A sport round has ten grounds of that sport only.">
                  <div className="flex flex-wrap gap-2">
                    {ROUNDS.map((option) => (
                      <Button
                        key={option.id}
                        type="button"
                        size="sm"
                        variant={region === option.id ? 'default' : 'outline'}
                        onClick={() => setRegion(option.id)}
                        className="rounded-full"
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </Field>
              </CardContent>
            </Card>

            <div className="min-w-0 space-y-6">
              <Card className="overflow-hidden rounded-2xl border-gray-200">
                <CardContent className="p-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 p-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-900">
                      <MonitorPlay className="h-5 w-5 text-primary" /> On your site
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <CopyButton text={embedCode} label="Copy embed code" />
                      <CopyButton text={link} label="Copy link" />
                    </div>
                  </div>
                  {/* The preview is the real round, exactly as a reader sees it. */}
                  <iframe
                    key={embedLink}
                    src={embedLink}
                    title="Preview of the partner round"
                    className="block h-[560px] w-full border-0 bg-gray-50"
                  />
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-gray-200">
                <CardContent className="p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-bold text-gray-900">
                      <Mail className="h-5 w-5 text-primary" /> In your newsletter
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {email && <CopyButton text={email.html} label="Copy email HTML" />}
                      <Button type="button" size="sm" className="rounded-full" onClick={loadEmail} disabled={emailState === 'loading'}>
                        {emailState === 'loading' && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
                        {email ? 'Refresh' : 'Make today’s card'}
                      </Button>
                    </div>
                  </div>
                  {email ? (
                    <iframe
                      srcDoc={`<!doctype html><meta charset="utf-8"><body style="margin:0;padding:16px;background:#f6f3f1;">${email.html}</body>`}
                      title="Preview of today’s email card"
                      sandbox=""
                      className="block h-[560px] w-full rounded-xl border border-gray-100"
                    />
                  ) : (
                    <p className="text-sm text-gray-600">
                      {emailState === 'failed'
                        ? 'The card could not be made here. It needs the site’s server, so try it on the live site.'
                        : 'One card with today’s first question and its photo, in your colour. Paste it into Beehiiv, Mailchimp, Substack or any editor that takes HTML.'}
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-gray-200">
                <CardContent className="p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-bold text-gray-900">
                      <Rss className="h-5 w-5 text-primary" /> Every morning, on its own
                    </h3>
                    <CopyButton text={feedUrl} label="Copy feed address" />
                  </div>
                  <p className="text-sm text-gray-600">
                    Give this feed to your newsletter tool (an RSS block in Beehiiv, an RSS campaign in Mailchimp) and
                    the day’s card is in every issue without anybody pasting it.
                  </p>
                  <code className="mt-3 block break-all rounded-lg bg-gray-50 p-3 text-xs text-gray-700">{feedUrl}</code>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-gray-200">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 font-bold text-gray-900">
                        <BarChart3 className="h-5 w-5 text-primary" /> Your report
                      </h3>
                      <p className="text-sm text-gray-600">
                        Readers who opened and finished the round, day by day.{' '}
                        <Link to={partnerReportPath('sample')} className="font-semibold text-primary underline">
                          See a sample
                        </Link>
                      </p>
                    </div>
                    {!key && (
                      <Button type="button" className="rounded-full" onClick={claimReport} disabled={claimState === 'loading'}>
                        {claimState === 'loading' ? (
                          <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                        ) : (
                          <KeyRound className="mr-1.5 h-4 w-4" />
                        )}
                        Get my report link
                      </Button>
                    )}
                  </div>
                  {claimError && <p className="mt-3 text-sm font-medium text-red-600">{claimError}</p>}
                  {key && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                      <p className="mb-2 text-sm font-semibold text-amber-900">
                        Save this link now. It is the only key to your report and it is not shown again.
                      </p>
                      <code className="block break-all rounded-lg bg-white p-2 text-xs text-gray-700">{reportLink}</code>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <CopyButton text={reportLink} label="Copy report link" />
                        <Button asChild size="sm" variant="outline" className="rounded-full">
                          <Link to={partnerReportPath(partner.slug, key)}>Open the report</Link>
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </section>

          <Card className="mt-12 rounded-2xl border-primary/30 bg-white">
            <CardContent className="flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Running a newsletter?</h2>
                <p className="text-gray-600">The pilot is free. Write to us and we will set up your round this week.</p>
              </div>
              <Button asChild size="lg" className="rounded-full px-8">
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('USA GeoArena for my newsletter')}`}>Talk to us</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
