// En: src/app/tabs/tabs.routes.ts
import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '', // Cuando la ruta sea 'tabs', se cargará este componente
    component: TabsPage,
    children: [ // Y estas son las sub-rutas o pestañas
      {
        path: 'home', // La ruta será /tabs/home
        loadComponent: () => import('../pages/home/home.page').then(m => m.HomePage),
      },
      {
        path: 'search', // La ruta será /tabs/search
        loadComponent: () => import('../pages/search/search.page').then(m => m.SearchPage),
      },
      {
        path: 'scan', // La ruta será /tabs/scan
        loadComponent: () => import('../pages/scan/scan.page').then(m => m.ScanPage),
      },
      {
        path: 'profile', // La ruta será /tabs/profile
        loadComponent: () => import('../pages/profile/profile.page').then(m => m.ProfilePage),
      },
      {
        // Si el usuario entra a /tabs sin especificar una pestaña, lo redirigimos a 'home'.
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];