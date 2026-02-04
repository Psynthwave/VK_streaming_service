export function useRatingClass(rating: number): string {
  if (rating >= 8.0) return 'rating-high';
  if (rating >= 7.0) return 'rating-good';
  if (rating >= 6.0) return 'rating-medium';
  return 'rating-low';
}