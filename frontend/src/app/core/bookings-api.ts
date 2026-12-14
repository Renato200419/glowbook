import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { API_URL } from './api.config';
import { Booking, NewBooking } from './models';

@Injectable({ providedIn: 'root' })
export class BookingsApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/bookings`;

  list() {
    return this.http.get<Booking[]>(this.url);
  }

  create(booking: NewBooking) {
    return this.http.post<Booking>(this.url, booking);
  }
}
