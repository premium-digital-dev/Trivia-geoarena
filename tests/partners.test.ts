/**
 * Unit tests for partner rounds: the address is the whole set-up, so the
 * cleaning of what comes in through it is what matters.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  cleanColor,
  cleanLogo,
  cleanSlug,
  DEFAULT_PARTNER_COLOR,
  parsePartner,
  partnerMonogram,
  partnerParams,
} from '../src/lib/partners.ts';
import { buildPartnerEmail, cleanPartnerRound, partnerRoundUrl } from '../newsletter/partner.ts';
import { getSportRoundForDay, SPORTS, sportOf, sportRegion } from '../src/lib/sport-rounds.ts';

describe('partners', () => {
  test('a slug keeps only letters, digits and single dashes', () => {
    assert.equal(cleanSlug('  The Morning Pitch!! '), 'the-morning-pitch');
    assert.equal(cleanSlug('a--b__c'), 'a-b-c');
    assert.equal(cleanSlug(42), '');
    assert.ok(cleanSlug('x'.repeat(80)).length <= 40);
  });

  test('a colour is a six digit hex, or the default', () => {
    assert.equal(cleanColor('#0F766E'), '#0f766e');
    assert.equal(cleanColor('abc'), '#aabbcc');
    assert.equal(cleanColor('red;background:url(x)'), DEFAULT_PARTNER_COLOR);
  });

  test('only an https logo is kept', () => {
    assert.equal(cleanLogo('https://example.com/logo.png'), 'https://example.com/logo.png');
    assert.equal(cleanLogo('http://example.com/logo.png'), undefined);
    assert.equal(cleanLogo('javascript:alert(1)'), undefined);
  });

  test('an address without a partner has none', () => {
    assert.equal(parsePartner(new URLSearchParams('date=2026-11-27')), null);
  });

  test('a partner without a name is named after the slug', () => {
    const partner = parsePartner(new URLSearchParams('partner=the-morning-pitch'));
    assert.deepEqual(partner, { slug: 'the-morning-pitch', name: 'The Morning Pitch', color: DEFAULT_PARTNER_COLOR });
  });

  test('the name loses anything that could be markup', () => {
    const partner = parsePartner(new URLSearchParams({ partner: 'x', brand: '<b>Bold</b> News' }));
    assert.equal(partner?.name, 'bBold/b News');
  });

  test('the link parameters read back to the same partner', () => {
    const partner = { slug: 'pitch', name: 'The Pitch', color: '#123456', logo: 'https://example.com/l.png' };
    assert.deepEqual(parsePartner(partnerParams(partner)), partner);
    assert.equal(partnerParams(partner, { embed: true }).get('embed'), '1');
  });

  test('a monogram is one or two letters', () => {
    assert.equal(partnerMonogram('The Morning Pitch'), 'TM');
    assert.equal(partnerMonogram('Pitch'), 'PI');
  });

  test('the email card links to the day under the partner name and escapes the text', () => {
    const partner = { slug: 'pitch', name: 'Pitch & Co', color: '#123456' };
    const input = { partner, site: 'https://geoarena.com/', day: '2026-11-27', region: 'usa' as const, question: 'Where is "Fenway"?' };
    const link = partnerRoundUrl(input);
    assert.ok(link.startsWith('https://geoarena.com/daily?partner=pitch'));
    assert.match(link, /date=2026-11-27/);
    const { html } = buildPartnerEmail(input);
    assert.match(html, /Pitch &amp; Co/);
    assert.match(html, /&quot;Fenway&quot;/);
    assert.match(html, /background:#123456/);
  });

  test('an unknown round is the American daily one', () => {
    assert.equal(cleanPartnerRound('world'), 'world');
    assert.equal(cleanPartnerRound('soccer'), 'soccer');
    assert.equal(cleanPartnerRound('chess'), 'usa');
    assert.equal(cleanPartnerRound(undefined), 'usa');
  });

  test('a sport round links to its own page', () => {
    const partner = { slug: 'pitch', name: 'Pitch', color: '#123456' };
    const link = partnerRoundUrl({ partner, site: 'https://geoarena.com', day: '2026-11-27', region: 'baseball' });
    assert.ok(link.startsWith('https://geoarena.com/round/baseball?partner=pitch'));
  });
});

describe('sport rounds', () => {
  for (const sport of SPORTS) {
    test(`the ${sport.id} round is ten venues of that sport, the same all day`, () => {
      const round = getSportRoundForDay('2026-11-27', sport.id);
      assert.equal(round.length, 10);
      assert.equal(new Set(round.map((question) => question.id)).size, 10);
      for (const question of round) assert.equal(sportOf(question), sport.id);
      assert.deepEqual(
        getSportRoundForDay('2026-11-27', sport.id).map((question) => question.id),
        round.map((question) => question.id),
      );
      assert.ok(['usa', 'world'].includes(sportRegion(round)));
    });
  }

  test('each sport has its own round on a day', () => {
    const soccer = getSportRoundForDay('2026-11-27', 'soccer').map((question) => question.id);
    const nextDay = getSportRoundForDay('2026-11-28', 'soccer').map((question) => question.id);
    assert.notDeepEqual(soccer, nextDay);
  });
});
