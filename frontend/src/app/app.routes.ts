import { Routes } from '@angular/router';

import { BookingsPage } from './features/bookings/bookings-page';
import { ServicesPage } from './features/services/services-page';

export const routes: Routes = [
  { path: 'services', component: ServicesPage, title: 'Services · GlowBook' },
  { path: 'bookings', component: BookingsPage, title: 'Bookings · GlowBook' },
  { path: '**', redirectTo: 'services' },
];
