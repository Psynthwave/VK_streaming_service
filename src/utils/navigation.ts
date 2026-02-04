import type { Router } from 'vue-router';

export function navigateToGenre(router: Router, genre: string): void {
  router.push(`/genres/${genre.toLowerCase()}`);
}

export function navigateToMovie(router: Router, movieId: string): void {
  router.push(`/movie/${movieId}`);
}