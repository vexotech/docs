// Run with `yarn test` (node --test; Node 24 strips the types).
// The subscription page's price book is customer-facing money math. Each example bill line must equal its overage
// times its rate, that rate must be one the page's rate tables state, the lines must add up to the total, and the
// export-rows example must follow the export-rows row of the Other usage table.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/settings/subscription/docs.mdx', import.meta.url), 'utf8');
const cents = (usd: string): number => Math.round(Number(usd.replace(/[$,]/g, '')) * 100);
const count = (text: string): number => Number(text.replace(/,/g, '').replace(/ million$/, 'e6'));

function section(heading: string): string {
  const start = page.indexOf(`### ${heading}\n`);
  assert.ok(start >= 0, `the "${heading}" section is missing`);
  const end = page.indexOf('\n### ', start + 1);
  return page.slice(start, end < 0 ? undefined : end);
}

function exampleBill() {
  const bill = section('Example bill');
  const rows = [...bill.matchAll(/^\| (.+?) \| \**(\$[\d,.]+)\** \|$/gm)].map(([, label, usd]) => ({ label, cents: cents(usd) }));
  const total = rows.find((row) => row.label === '**Total**');
  assert.ok(total && rows.length >= 9, 'the example bill table is missing or changed shape');
  return { bill, total, lines: rows.filter((row) => row !== total) };
}

test('each example bill line is its overage times a rate that the page states', () => {
  const { bill, lines } = exampleBill();
  const ratesElsewhere = page.replace(bill, '');
  for (const { label, cents: billed } of lines) {
    if (label.startsWith('Business package')) continue;
    if (label.includes('(within the free')) {
      assert.equal(billed, 0, label);
      continue;
    }
    const m = label.match(/\(([\d,.]+(?: million)?) past the (?:free|included) .+?, at (\$[\d.]+) (per million|per 1,000|a \w+)\)$/);
    assert.ok(m, `"${label}" doesn't state its overage and rate`);
    const [, overage, rate, unit] = m;
    const perUnits = unit === 'per million' ? 1e6 : unit === 'per 1,000' ? 1e3 : 1;
    assert.equal(Math.round((count(overage) * cents(rate)) / perUnits), billed, label);
    assert.match(ratesElsewhere, new RegExp(`\\${rate}(?![\\d.])`), `${rate} in "${label}" isn't a rate the page states`);
  }
});

test('the example bill lines add up to its total', () => {
  const { total, lines } = exampleBill();
  assert.equal(lines.reduce((sum, row) => sum + row.cents, 0), total!.cents);
});

test('the example bill without the Business package is the total less the Business line, at the Business price', () => {
  const { bill, total, lines } = exampleBill();
  const business = lines.find((row) => row.label.startsWith('Business package'));
  const without = bill.match(/Without the Business package, the same app pays (\$[\d,.]+)\./);
  assert.ok(business && without, 'the Business line or the without-Business sentence is missing');
  assert.equal(cents(without[1]), total!.cents - business.cents);
  assert.match(page, new RegExp(`\\*\\*Business package:\\*\\* an add-on to any paid plan, for \\$${business.cents / 100} a month`));
});

test('the export-rows example follows the export-rows rates', () => {
  const usage = section('Other usage');
  const row = usage.match(/^\| Export rows \| (\d+) million \| \$(\d+) per million from \d+ million to (\d+) million, then \$(\d+) per million \|$/m);
  const example = usage.match(/at \*\*(\d+) million export rows\*\*.*: \*\*(\$[\d,.]+)\*\* for the period\./);
  assert.ok(row && example, 'the export-rows row or its example is missing or changed shape');
  const [free, low, upTo, high] = row.slice(1).map(Number);
  const rows = Number(example[1]);
  assert.equal(cents(example[2]), ((upTo - free) * low + (rows - upTo) * high) * 100);
});
