export function clamp(value: number, lowerBound: number, upperBound: number): number {
  const min = Math.min(lowerBound, upperBound);
  const max = Math.max(lowerBound, upperBound);
  
  return Math.min(Math.max(value, min), max);
}