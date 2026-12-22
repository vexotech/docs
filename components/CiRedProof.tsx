// Temporary: proves the Test workflow fails on an ESLint error. Reverted in the next commit.
import { useState } from 'react';

export function CiRedProof({ on }: { on: boolean }) {
  if (on) {
    const [value] = useState(0);
    return <span>{value}</span>;
  }
  return null;
}
