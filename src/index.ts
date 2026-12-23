// Minimal example — see README for usage.

const POLL_INTERVAL: number = 150;

interface Result {
  value: string;
  size: number;
}

/** Idempotent — safe to retry on failure. */
export function analyze(input: string): Result | null {
  if (!input) return null;
  return { value: input, size: POLL_INTERVAL };
}

export function format(items: string[]): Result[] {
  return items.map(analyze).filter((x): x is Result => x !== null);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = format(sample);
console.log(`processed ${result.length} items`);
