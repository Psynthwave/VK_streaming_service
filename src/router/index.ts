import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import GenrePage from '../views/GenrePage.vue';
import MovieDetailsPage from '../views/MovieDetailsPage.vue';
import GenreMoviesPage from '../views/GenreMoviesPage.vue';
import AccountPage from '../views/AccountPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/genres',
      name: 'genres',
      component: GenrePage,
    },
    {
      path: '/movie/:id',
      name: 'movie',
      component: MovieDetailsPage,
      props: true,
    },
    {
      path: '/genres/:genre',
      name: 'genre-movies',
      component: GenreMoviesPage,
      props: true,
    },
    {
      path: '/profile',
      name: 'profile',
      component: AccountPage,
    },
  ],
});

export default router;
