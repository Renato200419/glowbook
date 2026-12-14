import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ApiError, toApiError } from '../../core/api-error';
import { BookingsApi } from '../../core/bookings-api';
import { Booking, NewBooking, Service } from '../../core/models';
import { errorMessage, notInThePast, requiredText, today } from '../../shared/validators';

@Component({
  selector: 'app-booking-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './booking-form.html',
})
export class BookingForm {
  private readonly api = inject(BookingsApi);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly services = input.required<Service[]>();
  readonly created = output<Booking>();

  protected readonly minDate = today();
  protected readonly saving = signal(false);
  protected readonly error = signal<ApiError | null>(null);
  protected readonly success = signal('');

  protected readonly form = this.fb.group({
    client_name: ['', [requiredText, Validators.maxLength(100)]],
    client_email: [
      '',
      [requiredText, Validators.maxLength(150), Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)],
    ],
    service_id: this.fb.control<number | null>(null, Validators.required),
    booking_date: ['', [Validators.required, notInThePast]],
    booking_time: ['', Validators.required],
  });

  protected errorFor(field: keyof typeof this.form.controls, label: string) {
    return errorMessage(this.form.controls[field], label) ?? this.error()?.fields[field];
  }

  protected submit() {
    this.error.set(null);
    this.success.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.api.create(this.form.getRawValue() as NewBooking).subscribe({
      next: (booking) => {
        this.form.reset();
        this.saving.set(false);
        this.success.set(`Booking created for ${booking.client_name}`);
        this.created.emit(booking);
      },
      error: (response: HttpErrorResponse) => {
        this.saving.set(false);
        this.error.set(toApiError(response));
      },
    });
  }
}
