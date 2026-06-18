import { Route } from '@angular/router';
import { Home } from './home';

export const appRoutes: Route[] = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: 'products',
    // Module Federation wiring: Angular lazy-loads the exposed route list from the product remote.
    loadChildren: () => import('product/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'orders',
    // Module Federation wiring: this Angular wrapper mounts the exposed React order remote.
    loadComponent: () => import('./react-remote').then((m) => m.ReactRemote),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
