// Run with `yarn test` (node --test; Node 24 strips the types).
// The subscription page's price book is customer-facing money math. Each example bill line must use its own
// usage's free amount and rate from the page's rate tables, equal its overage times that rate, and add up to the
// total; the export-rows example must follow the export-rows row; the Business prices must agree with each other;
// and the Billing page's free events and replay prices must match the price book.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/settings/subscription/docs.mdx', import.meta.url), 'utf8');
const cents = (usd: string): number => Math.round(Number(usd.replace(/[$,]/g, '')) * 100);
const count = (text: string): number =>
  Number(text.replace(/,/g, '').replace(/ ?million$|M$/, 'e6').replace(/K$/, 'e3'));

function section(heading: string): string {
  const start = page.indexOf(`### ${heading}\n`);
  assert.ok(start >= 0, `the "${heading}" section is missing`);
  const end = page.indexOf('\n### ', start + 1);
  return page.slice(start, end < 0 ? undefined : end);
}

function must(match: RegExpMatchArray | null, what: string): RegExpMatchArray {
  assert.ok(match, `${what} is missing or changed shape`);
  return match;
}

function firstEventsBand(): { from: number; to: number; rate: string } | undefined {
  const [first] = [...section('Rates').matchAll(/^\| ([\d.]+[KM]) – ([\d.]+[KM]) \| (\$\d+ per million) \|$/gm)]
    .map(([, from, to, rate]) => ({ from: count(from), to: count(to), rate }));
  return first;
}

// Each usage's free amount and rate ("$20 per million"), from the section of the page that prices it.
function source(usage: string, quantity: number): { free: number; rate: string } {
  if (usage === 'events') {
    const first = firstEventsBand();
    // Events are graduated, so one rate covers a line only inside the first paid band.
    assert.ok(first && quantity > first.from && quantity <= first.to, `${quantity} events leave the first paid band`);
    return { free: first.from, rate: first.rate };
  }
  if (usage === 'session replays') {
    const replays = section('Session replays');
    return {
      free: count(must(replays.match(/includes \*\*([\d,]+) session replays/), 'the included replays')[1]),
      rate: must(replays.match(/\*\*(\$[\d.]+ per 1,000)\*\*/), 'the replay rate')[1],
    };
  }
  if (usage === 'seats') {
    const seats = section('Seats');
    return {
      free: count(must(seats.match(/first \*\*(\d+) seats are included\*\*/), 'the included seats')[1]),
      rate: `${must(seats.match(/seat is \*\*(\$[\d.]+) per month\*\*/), 'the seat price')[1]} per seat`,
    };
  }
  const row = must(section('Other usage').match(new RegExp(`^\\| \\[?${usage}\\]?(?:\\(#[\\w-]+\\))? \\| ([\\d,]+(?: million)?) \\| (\\$[\\d.]+ per \\w+)(?: from [\\d,]+(?: million)? to ([\\d,]+(?: million)?), then \\$[\\d.]+ per \\w+)? \\|$`, 'mi')), `the ${usage} row`);
  // Export rows are graduated too: the first rate covers a line only up to the end of its band.
  if (row[3]) assert.ok(quantity <= count(row[3]), `${quantity} ${usage} leave the first paid band`);
  if (usage === 'feature flag requests') {
    const flags = section('Feature flag requests');
    assert.equal(count(must(flags.match(/includes \*\*([\d,]+) flag requests/), 'the included flag requests')[1]), count(row[1]), 'the flag row and the flag section disagree on the free amount');
    assert.equal(must(flags.match(/flag requests are \*\*(\$[\d.]+ per million)\*\*/), 'the flag rate')[1], row[2], 'the flag row and the flag section disagree on the rate');
  }
  return { free: count(row[1]), rate: row[2] };
}

function exampleBill() {
  const bill = section('Example bill');
  const rows = [...bill.matchAll(/^\| (.+?) \| \**(\$[\d,.]+)\** \|$/gm)].map(([, label, usd]) => ({ label, cents: cents(usd) }));
  const total = rows.find((row) => row.label === '**Total for the period**');
  const bodyRows = bill.split('\n').filter((line) => line.startsWith('| ') && !/^\| (Item|---) /.test(line));
  assert.ok(total && rows.length === bodyRows.length, 'the example bill table is missing or has a line in another shape');
  return { bill, total, lines: rows.filter((row) => row !== total) };
}

test('each example bill line uses its own usage\'s free amount and rate, and bills its overage at that rate', () => {
  for (const { label, cents: billed } of exampleBill().lines) {
    if (label.startsWith('Business package')) continue;
    const [, quantityText, usage, overageText, freeText, rate, withinFreeText] = must(label.match(
      /^([\d,.]+(?: million)?) (.+?) \((?:([\d,.]+(?: million)?) past the (?:free|included) ([\d,.]+(?: million)?), at (\$[\d.]+ per [\w,]+)|within the free ([\d,.]+(?: million)?))\)$/,
    ), `"${label}"`);
    const quantity = count(quantityText);
    const priced = source(usage.toLowerCase(), quantity);
    if (withinFreeText) {
      assert.equal(count(withinFreeText), priced.free, label);
      assert.ok(quantity <= priced.free, label);
      assert.equal(billed, 0, label);
      continue;
    }
    assert.equal(count(freeText), priced.free, label);
    assert.equal(count(overageText), quantity - priced.free, label);
    assert.equal(rate, priced.rate, label);
    const [, usd, per] = must(rate.match(/^(\$[\d.]+) per ([\w,]+)$/), rate);
    const perUnits = per === 'million' ? 1e6 : per === '1,000' ? 1e3 : 1;
    assert.equal(Math.round((count(overageText) * cents(usd)) / perUnits), billed, label);
  }
});

test('the example bill lines add up to its total', () => {
  const { total, lines } = exampleBill();
  assert.equal(lines.reduce((sum, row) => sum + row.cents, 0), total!.cents);
});

test('the example bill without the Business package is the total less the Business line, at the Business price', () => {
  const { bill, total, lines } = exampleBill();
  const business = lines.find((row) => row.label.startsWith('Business package'));
  const without = bill.match(/Without the Business package, the same account pays (\$[\d,.]+)\./);
  assert.ok(business && without, 'the Business line or the without-Business sentence is missing');
  assert.equal(cents(without[1]), total!.cents - business.cents);
  const [, monthly, annualMonthly, annual] = must(page.match(
    /\*\*Business package:\*\* an add-on to any paid plan, for (\$[\d,]+) a month, or (\$[\d,]+) a month billed annually \((\$[\d,]+) a year\)/,
  ), 'the Business package prices');
  assert.equal(cents(monthly), business.cents);
  assert.equal(cents(annualMonthly) * 12, cents(annual));
});

test('the export-rows example follows the export-rows rates', () => {
  const usage = section('Other usage');
  const row = must(usage.match(/^\| Export rows \| (\d+) million \| \$(\d+) per million from (\d+) million to (\d+) million, then \$(\d+) per million \|$/m), 'the export-rows row');
  const example = must(usage.match(/at (\d+) million export rows in a billing period, the first (\d+) million are free, the next (\d+) million are billed at \$(\d+) per million, and the last (\d+) million at \$(\d+) per million: (\$[\d,.]+) for the period\./), 'the export-rows example');
  const [free, low, from, upTo, high] = row.slice(1).map(Number);
  const [rows, firstFree, next, nextRate, last, lastRate] = example.slice(1, 7).map(Number);
  assert.equal(from, free, 'the paid band starts where the free rows end');
  assert.deepEqual([firstFree, next, nextRate, last, lastRate], [free, Math.min(rows, upTo) - free, low, rows - upTo, high], 'the breakdown follows the bands');
  const usd = Math.max(0, Math.min(rows, upTo) - free) * low + Math.max(0, rows - upTo) * high;
  assert.equal(cents(example[7]), usd * 100);
});

test('the Free plan bullet uses the free events and replays from their own sections', () => {
  const [, events, replays] = must(page.match(/\*\*Free:\*\* ([\d,]+) events and ([\d,]+) session replays a month/), 'the Free plan bullet');
  assert.equal(count(events), firstEventsBand()?.from);
  assert.equal(count(replays), source('session replays', 0).free);
});

test('the Billing page states the same free events, included replays, and replay rate as the price book', () => {
  const billing = readFileSync(new URL('../app/settings/billing/docs.mdx', import.meta.url), 'utf8');
  const [, events] = must(billing.match(/The first \*\*([\d,]+) events each month are free\*\*/), 'the Billing page free events');
  const [, replays, rate] = must(billing.match(/\*\*([\d,]+) replays per cycle are included free\*\*, then \*\*(\$[\d.]+ per 1,000)\*\*/), 'the Billing page replay prices');
  const priced = source('session replays', 0);
  assert.equal(count(events), firstEventsBand()?.from);
  assert.equal(count(replays), priced.free);
  assert.equal(rate, priced.rate);
});
