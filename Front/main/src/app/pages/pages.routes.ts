import { Routes } from '@angular/router';
import { StarterComponent } from './starter/starter.component';
import { ClientComponent } from './client/client.component';

//when we say pages we mean the admin 
export const PagesRoutes: Routes = [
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
  },
  // Optionally, redirect empty path to dashboard or client if needed
  // { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];