import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Inicio · mi-app-angular',
    loadComponent: () => import('./pages/home').then((m) => m.Home),
  },
  {
    path: 'contador',
    title: 'Contador · mi-app-angular',
    loadComponent: () => import('./pages/counter').then((m) => m.Counter),
  },
  {
    path: 'archivos',
    title: 'Archivos · mi-app-angular',
    loadComponent: () => import('./pages/archivos').then((m) => m.Archivos),
  },
  {
    path: 'acerca',
    title: 'Acerca de · mi-app-angular',
    loadComponent: () => import('./pages/about').then((m) => m.About),
  },
  {
    path: 'despliegue',
    title: 'Despliegue · mi-app-angular',
    loadComponent: () => import('./pages/deploy').then((m) => m.Deploy),
  },
  { path: '**', redirectTo: '' },
];
