import { Routes } from '@angular/router';
import { StarterComponent } from './starter/starter.component';
import { ClientComponent } from './client/client.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';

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
  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    data: {
      title: 'Admin Dashboard',
      urls: [{ title: 'Admin Dashboard', url: '/admin/dashboard' }]
    }
  },
  // Optionally, redirect empty path to dashboard or client if needed
  // { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];