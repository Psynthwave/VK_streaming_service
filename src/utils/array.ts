export function getRandomElement<T>(array: T[]): T | null {
  if (!array || array.length === 0) return null;
  return array[Math.floor(Math.random() * array.length)];
}