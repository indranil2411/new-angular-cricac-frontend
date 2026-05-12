import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/index.page').then(m => m.default),
  },
  // {
  //   path: 'dashboard',
  //   loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.routes),
  // },
  {
    path: 'login',
    loadComponent: () => import('./pages/login.component/login.component').then(m => m.LoginComponent),
  }
];
