// Run with `yarn test` (node --test; Node 24 strips the types).
// The subscription page's example bill is customer-facing money math: its lines must add up to its total, and the
// "without the Business package" amount must be that total less the Business line.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/settings/subscription/docs.mdx', import.meta.url), 'utf8');
const cents = (usd: string): number => Math.round(Number(usd.replace(/[$,]/g, '')) * 100);

const bill = page.split('### Example bill')[1].split('\n### ')[0];
const rows = [...bill.matchAll(/^\| (.+?) \| \**(\$[\d,.]+)\** \|$/gm)].map(([, label, usd]) => ({ label, cents: cents(usd) }));
const total = rows.find((row) => row.label === '**Total**');
const lines = rows.filter((row) => row !== total);
const business = lines.find((row) => row.label.startsWith('Business package'));

test('the example bill lines add up to its total', () => {
  assert.ok(total && lines.length >= 8, 'the example bill table is missing or changed shape');
  assert.equal(lines.reduce((sum, row) => sum + row.cents, 0), total.cents);
});

test('the example bill without the Business package is the total less the Business line, at the Business price', () => {
  const without = bill.match(/Without the Business package, the same app pays (\$[\d,.]+)\./);
  assert.ok(business && without, 'the Business line or the without-Business sentence is missing');
  assert.equal(cents(without[1]), total!.cents - business.cents);
  assert.match(page, new RegExp(`\\*\\*Business package:\\*\\* an add-on to any paid plan, for \\$${business.cents / 100} a month`));
});
