import { HttpErrorResponse } from '@angular/common/http';

export interface ApiError {
  message: string;
  fields: Record<string, string>;
}

export function toApiError(response: HttpErrorResponse): ApiError {
  if (response.status === 0) {
    return { message: 'Cannot reach the API. Is the backend running?', fields: {} };
  }

  return {
    message: response.error?.message ?? 'Something went wrong',
    fields: response.error?.errors ?? {},
  };
}
