// Temporary: proves the Test workflow fails on a failing test. Reverted in the next commit.
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('fails on purpose', () => {
  assert.equal(1, 2);
});
