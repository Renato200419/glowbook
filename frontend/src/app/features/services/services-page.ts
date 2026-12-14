import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

import { toApiError } from '../../core/api-error';
import { Service } from '../../core/models';
import { ServicesApi } from '../../core/services-api';
import { ServiceForm } from './service-form';

@Component({
  selector: 'app-services-page',
  imports: [DecimalPipe, ServiceForm],
  templateUrl: './services-page.html',
})
export class ServicesPage {
  private readonly api = inject(ServicesApi);

  protected readonly services = signal<Service[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal('');

  constructor() {
    this.load();
  }

  protected load() {
    this.loading.set(true);
    this.loadError.set('');
    this.api.list().subscribe({
      next: (services) => {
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
