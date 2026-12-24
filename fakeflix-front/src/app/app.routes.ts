import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Accueil – Fakeflix',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'films',
    title: 'Films – Fakeflix',
    loadComponent: () =>
      import('./pages/all-movies/all-movies.component').then((m) => m.AllMoviesComponent),
  },
  {
    path: 'series',
    title: 'Séries – Fakeflix',
    loadComponent: () =>
      import('./pages/all-series/all-series.component').then((m) => m.AllSeriesComponent),
  },
  {
    path: 'movie/:id',
    title: 'Fiche film – Fakeflix',
    loadComponent: () =>
      import('./pages/movie-details/movie-details.component').then((m) => m.MovieDetailsComponent),
  },
  {
    path: 'movies/:typeId',
    title: 'Films par genre – Fakeflix',
    loadComponent: () =>
      import('./pages/genre-movies/genre-movies.component').then((m) => m.GenreMoviesComponent),
  },
  {
    path: 'recherche',
    title: 'Recherche – Fakeflix',
    loadComponent: () => import('./pages/search/search.component').then((m) => m.SearchComponent),
  },
  {
    path: 'doc',
    title: 'Composants – Fakeflix',
    loadComponent: () => import('./pages/doc/doc.component').then((m) => m.DocComponent),
  },
  {
    path: '**',
    title: 'Page introuvable – Fakeflix',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
