import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'doc',
    title: 'Composants – Fakeflix',
    loadComponent: () => import('./pages/doc/doc.component').then((m) => m.DocComponent),
  },
];
