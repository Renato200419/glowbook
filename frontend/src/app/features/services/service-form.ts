import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ApiError, toApiError } from '../../core/api-error';
import { NewService, Service } from '../../core/models';
import { ServicesApi } from '../../core/services-api';
import { errorMessage, requiredText } from '../../shared/validators';

@Component({
  selector: 'app-service-form',
  imports: [ReactiveFormsModule],
  templateUrl: './service-form.html',
})
export class ServiceForm {
  private readonly api = inject(ServicesApi);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly created = output<Service>();

  protected readonly saving = signal(false);
  protected readonly error = signal<ApiError | null>(null);
  protected readonly success = signal('');

  protected readonly form = this.fb.group({
    name: ['', [requiredText, Validators.maxLength(100)]],
    description: ['', [requiredText, Validators.maxLength(1000)]],
    price: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(99999999.99),
    ]),
    duration: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(1440),
      Validators.pattern(/^\d+$/),
    ]),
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
    this.api.create(this.form.getRawValue() as NewService).subscribe({
      next: (service) => {
        this.form.reset();
        this.saving.set(false);
        this.success.set(`"${service.name}" was added`);
        this.created.emit(service);
      },
      error: (response: HttpErrorResponse) => {
        this.saving.set(false);
        this.error.set(toApiError(response));
      },
    });
  }
}
