import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },

  { path: 'inicio', loadComponent: () => import('./pages/inicio/inicio').then(m => m.Inicio) },

  { path: 'artistas', loadComponent: () => import('./pages/artistas/artistas').then(m => m.Artistas) },

  { path: 'albumes', loadComponent: () => import('./pages/albumes/albumes').then(m => m.Albumes) },

  { path: 'contacto', loadComponent: () => import('./pages/contacto/contacto').then(m => m.Contacto) },

];