import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Accueil – Fakeflix',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'doc',
    title: 'Composants – Fakeflix',
    loadComponent: () => import('./pages/doc/doc.component').then((m) => m.DocComponent),
  },
];
