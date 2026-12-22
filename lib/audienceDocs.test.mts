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
  // PersonSql.identifyId in vexo-api: trimmed of spaces, A to Z lowercased, and "", "null" and "undefined" name nobody.
  assert.match(surveys, /case of the letters A to Z, and spaces at either end/);
  assert.match(surveys, /user ID is empty, `null`, or `undefined`/);
  assert.match(surveys, /before it used Vexo/);
  assert.match(surveys, /counts the devices that Vexo still keeps/);
  assert.match(surveys, /If inactive devices are deleted under your \[data retention\]\(\/settings\/data-retention\), someone who comes back after that counts as new/);
});

test('the reference says that a missing or unknown value never matches, except a missing platform', () => {
  const surveys = reference('surveys');
  assert.match(surveys, /never match/);
  assert.match(surveys, /no recorded platform counts as `MOBILE`/);
  assert.match(surveys, /longer than 9 digits can't be read/);
});

test('the surveys page targets any cohort, and the flags page checks device conditions', () => {
  assert.match(page('surveys'), /500,000/);
  assert.match(page('feature-flags'), /meets every device condition/);
  assert.match(page('feature-flags'), /10 device conditions/);
});

// The "Apply a cohort" section of the cohorts page, up to the next heading.
const applySection = (): string => {
  const cohorts = page('cohorts-segments');
  const start = cohorts.indexOf('### Apply a cohort');
  assert.ok(start >= 0, 'the cohorts page has an Apply a cohort section');
  const end = cohorts.indexOf('\n#', start + 1);
  return cohorts.slice(start, end < 0 ? undefined : end);
};

test('the cohorts page lists every rule kind', () => {
  const cohorts = page('cohorts-segments');
  for (const kind of ['has trait', 'built-in event', 'device is', 'revenue event']) assert.ok(cohorts.includes(kind), kind);
});

test('the Apply a cohort section names every card it filters, and what shows every user', () => {
  const apply = applySection();
  for (const consumer of ['custom event widgets', 'funnels', 'engagement matrix', 'User flow', 'Retention cohorts']) {
    assert.ok(apply.includes(consumer), consumer);
  }
  const everyUser = apply.split('\n').find(line => line.includes('shows every user'));
  assert.ok(everyUser, 'a sentence says what shows every user');
  for (const unfiltered of ['People', 'Session Replays', 'retention milestones']) assert.ok(everyUser.includes(unfiltered), unfiltered);
});

test('the cohorts page sends surveys and flags to their own cohort sections', () => {
  const cohorts = page('cohorts-segments');
  assert.match(cohorts, /\/surveys#cohorts/);
  assert.match(cohorts, /\/feature-flags#cohorts/);
});

test('the cohorts page says only * is a wildcard, and that active means a session event', () => {
  const cohorts = page('cohorts-segments');
  assert.match(cohorts, /`_` and `%` included, matches only itself/);
  assert.match(cohorts, /an event that belongs to a session/);
  assert.doesNotMatch(cohorts, /any activity at all/);
});

test('the retention and user flow pages say what the cohorts page says', () => {
  assert.match(page('dashboard/retention'), /Retention cohorts/);
  assert.match(page('dashboard/retention'), /cohort/i);
  assert.match(page('dashboard/user-flow'), /applies the \[cohort\]/);
  assert.match(page('dashboard/user-flow'), /date range/);
});

test('the surveys page combines every part of the audience, and keeps the last members of a cohort', () => {
  const surveys = page('surveys');
  assert.match(surveys, /meet every part of the audience that you set/);
  assert.match(surveys, /If a later refresh fails, Vexo keeps the cohort's last members for up to about 30 minutes/);
});

test('the user flow page describes the anchor, steps, events, and session list', () => {
  const flow = page('dashboard/user-flow');
  for (const control of ['Session start', 'Paths starting at', 'Paths ending at', '5 steps', 'Custom events',
    'Start paths here', 'End paths here', 'dropped off']) {
    assert.ok(flow.includes(control), control);
  }
  assert.doesNotMatch(flow, /All screens/);
});
