/**
 * Deterministic shuffle using Fisher-Yates algorithm with seeded random
 */

export function seededRandom(seed: number): () => number {
  let state = seed;
  return function() {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

export function shuffleArray<T>(array: T[], seed?: number): T[] {
  const arr = [...array];
  const random = seed ? seededRandom(seed) : Math.random;
  
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  
  return arr;
}