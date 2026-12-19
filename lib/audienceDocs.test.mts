// Run with `yarn test` (node --test; Node 24 strips the types).
// Guards the audience targeting pages: what the surveys, flags, cohorts, retention, and user flow pages say about
// device conditions and cohorts has to stay in step with vexo-api's DeviceProperty and DeviceOperator.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const MOBILE = path.join(import.meta.dirname, '..', 'app', 'react-native-guide', 'mobile-features');
const page = (route: string): string => fs.readFileSync(path.join(MOBILE, route, 'docs.mdx'), 'utf8');

// audience/dto/DeviceProperty and DeviceOperator in vexo-api.
const PROPERTIES = ['FIRST_SEEN', 'APP_VERSION', 'OS', 'OS_VERSION', 'MODEL', 'PLATFORM', 'COUNTRY'];
const OPERATORS = [
  'MORE_THAN_DAYS_AGO', 'LESS_THAN_DAYS_AGO', 'BEFORE', 'AFTER',
  'EQ', 'NOT', 'GT', 'GTE', 'LT', 'LTE',
  'IN', 'NOT_IN',
];

// The device conditions reference that the surveys and flags pages both carry, between two one-line comments.
const START = '{/* device-conditions: start */}';
const END = '{/* device-conditions: end */}';
const reference = (route: string): string => {
  const source = page(route);
  const start = source.indexOf(START);
  const end = source.indexOf(END);
  assert.ok(start >= 0 && end > start, `${route} marks its device conditions reference with ${START} and ${END}`);
  return source.slice(start + START.length, end).trim();
};

test('no page says that surveys are limited to trait cohorts, or that user flow ignores cohorts', () => {
  const stale = [/available for surveys yet/, /built from person traits/, /cohorts and segments, don't apply/];
  for (const route of ['surveys', 'feature-flags', 'cohorts-segments', 'dashboard/retention', 'dashboard/user-flow']) {
    for (const pattern of stale) assert.doesNotMatch(page(route), pattern, `${route}: ${pattern}`);
  }
});

test('the surveys and flags pages carry the same device conditions reference', () => {
  assert.equal(reference('surveys'), reference('feature-flags'));
});

test('the reference names every device property and operator of the API', () => {
  const surveys = reference('surveys');
  for (const name of [...PROPERTIES, ...OPERATORS]) assert.ok(surveys.includes(`\`${name}\``), `${name} is missing`);
});

test('the reference defines first seen per person, with the pre-integration and retention caveats', () => {
  const surveys = reference('surveys');
  assert.match(surveys, /same user ID/);
  assert.match(surveys, /before it used Vexo/);
  assert.match(surveys, /60 days on the free plan, 730 days on a paid plan/);
  assert.match(surveys, /\]\(\/settings\/data-retention/);
});

test('the reference says that a missing or unknown value never matches', () => {
  assert.match(reference('surveys'), /never match/);
});

test('the surveys page targets any cohort, and the flags page checks device conditions', () => {
  assert.match(page('surveys'), /500,000/);
  assert.match(page('feature-flags'), /meets every device condition/);
  assert.match(page('feature-flags'), /10 device conditions/);
});

test('the cohorts page lists every rule kind and every consumer', () => {
  const cohorts = page('cohorts-segments');
  for (const kind of ['has trait', 'built-in event', 'device is', 'revenue event']) assert.ok(cohorts.includes(kind), kind);
  for (const consumer of ['custom event widgets', 'funnels', 'engagement matrix', 'User flow', 'Retention cohorts',
    'feature flags', 'surveys', 'People', 'Session Replays']) {
    assert.ok(cohorts.includes(consumer), consumer);
  }
});

test('the retention and user flow pages say what the cohorts page says', () => {
  assert.match(page('dashboard/retention'), /Retention cohorts/);
  assert.match(page('dashboard/retention'), /cohort/i);
  assert.match(page('dashboard/user-flow'), /applies the \[cohort\]/);
  assert.match(page('dashboard/user-flow'), /date range/);
});
