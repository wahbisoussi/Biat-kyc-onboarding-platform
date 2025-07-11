import { Routes } from '@angular/router';
import { StarterComponent } from './starter/starter.component';
import { ClientComponent } from './client/client.component';

export const PagesRoutes: Routes = [
  {
    path: '', // This path will be relative to parent
    children: [
      {
        path: 'dashboard',
        component: StarterComponent,
        data: {
          title: 'Dashboard',
          urls: [{ title: 'Dashboard', url: '/dashboard' }]
        }
      },
      {
        path: 'client',
        component: ClientComponent,
        data: {
          title: 'Account Opening',
          urls: [{ title: 'Client', url: '/client' }]
        }
      }
    ]
  }
];