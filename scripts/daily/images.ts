/**
 * Adds the bank's pictures to the days already written in `daily_rounds`.
 *
 *   node --experimental-strip-types scripts/daily/images.ts --dry
 *   node --experimental-strip-types scripts/daily/images.ts
 *
 * The schedule script gives a new day its pictures as it deals it. Days that
 * were written before a picture was found get it here: a question that has
 * no picture yet takes the one in content/daily/images.json, and nothing
 * else about the day changes. A picture is only shown once a question is
 * answered, so adding one to a day in play is safe.
 *
 * Run `npm run images:fetch -- --bank` first. Needs SUPABASE_URL and
 * SUPABASE_SERVICE_ROLE_KEY, read from .env.local and .env when they are not
 * set already.
 */

import fs from 'node:fs';
import path from 'node:path';
import { BANK_DIR, loadBankImages } from './bank.ts';
import type { Question } from '../../src/lib/game-data.ts';

const ROOT = path.join(BANK_DIR, '..', '..');
for (const file of ['.env.local', '.env']) {
  const full = path.join(ROOT, file);
  if (fs.existsSync(full)) process.loadEnvFile(full);
}

const dry = process.argv.includes('--dry');

function supabase(pathname: string, init: RequestInit = {}) {
  const base = String(process.env.SUPABASE_URL ?? '').replace(/\/$/, '');
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY ?? '');
  if (!base || !key) throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are needed.');
  return fetch(`${base}${pathname}`, {
    ...init,
    headers: {
      apikey: key,
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      ...(init.headers ?? {}),
    },
  });
}

type Row = { day_key: string; region: string; questions: Question[] };

const images = loadBankImages();
if (Object.keys(images).length === 0) {
  throw new Error('content/daily/images.json has no pictures; run npm run images:fetch -- --bank first.');
}

const rows: Row[] = [];
for (let offset = 0; ; offset += 1000) {
  const response = await supabase(
    `/rest/v1/daily_rounds?select=day_key,region,questions&order=day_key.asc&limit=1000&offset=${offset}`,
  );
  if (!response.ok) throw new Error(`daily_rounds could not be read: ${response.status} ${await response.text()}`);
  const page = (await response.json()) as Row[];
  rows.push(...page);
  if (page.length < 1000) break;
}

let days = 0;
let pictures = 0;
for (const row of rows) {
  let added = 0;
  const questions = row.questions.map((question) => {
    const image = images[question.id];
    if (question.image || !image) return question;
    added += 1;
    return { ...question, image };
  });
  if (added === 0) continue;

  days += 1;
  pictures += added;
  console.log(`${row.day_key} ${row.region}: ${added} picture(s)`);
  if (dry) continue;

  const response = await supabase(
    `/rest/v1/daily_rounds?day_key=eq.${row.day_key}&region=eq.${row.region}`,
    {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ questions }),
    },
  );
  if (!response.ok) {
    throw new Error(`${row.day_key} ${row.region} could not be updated: ${response.status} ${await response.text()}`);
  }
}

console.log(`${pictures} picture(s) on ${days} day(s)${dry ? ' - dry run, nothing was written' : ''}.`);
