export function getReviewLabel(rating: number): string {
  if (rating >= 4.8) return 'Exceptional';
  if (rating >= 4.5) return 'Loved by shoppers';
  if (rating >= 4.2) return 'Highly rated';
  return 'Customer favorite';
}
