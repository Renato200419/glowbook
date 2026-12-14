import { DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';

import { toApiError } from '../../core/api-error';
import { BookingsApi } from '../../core/bookings-api';
import { Booking, Service } from '../../core/models';
import { ServicesApi } from '../../core/services-api';
import { BookingForm } from './booking-form';

@Component({
  selector: 'app-bookings-page',
  imports: [BookingForm, DatePipe, DecimalPipe],
  templateUrl: './bookings-page.html',
})
export class BookingsPage {
  private readonly bookingsApi = inject(BookingsApi);
  private readonly servicesApi = inject(ServicesApi);

  protected readonly bookings = signal<Booking[]>([]);
  protected readonly services = signal<Service[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal('');

  constructor() {
    this.load();
  }

  protected load() {
    this.loading.set(true);
    this.loadError.set('');
    forkJoin({ bookings: this.bookingsApi.list(), services: this.servicesApi.list() }).subscribe({
      next: ({ bookings, services }) => {
        this.bookings.set(bookings);
        this.services.set(services);
        this.loading.set(false);
      },
      error: (response: HttpErrorResponse) => {
        this.loadError.set(toApiError(response).message);
        this.loading.set(false);
      },
    });
  }
}
