import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { API_URL } from './api.config';
import { NewService, Service } from './models';

@Injectable({ providedIn: 'root' })
export class ServicesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/services`;

  list() {
    return this.http.get<Service[]>(this.url);
  }

  create(service: NewService) {
    return this.http.post<Service>(this.url, service);
  }
}
