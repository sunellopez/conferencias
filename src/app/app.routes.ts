import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/conferencias', pathMatch: 'full' },
  { path: 'conferencias', loadComponent: () => import('./features/conferencias/conferencias').then(m => m.Conferencias) },
  { path: 'conferencia/:id/inscritos', loadComponent: () => import('./features/conferencias/inscritos-list/inscritos-list').then(m => m.InscritosList) },
  { path: 'home', loadComponent: () => import('./features/home/home').then(m => m.Home) },
  { path: 'registro/:id', loadComponent: () => import('./features/registro/registro').then(m => m.Registro) },
];
