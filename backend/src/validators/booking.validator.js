import { HttpError } from '../utils/http-error.js';
import { isBlank, toText } from './common.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

// Rejects well-formed but impossible dates such as 2027-02-30.
function isRealDate(value) {
  if (!DATE_PATTERN.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// The server's local date as YYYY-MM-DD.
const today = () => new Date().toLocaleDateString('en-CA');

export function validateBooking(body = {}) {
  const errors = {};
  const clientName = toText(body.client_name);
  const clientEmail = toText(body.client_email);
  const serviceId = Number(body.service_id);
  const bookingDate = toText(body.booking_date);
  const bookingTime = toText(body.booking_time);

  if (!clientName) errors.client_name = 'Client name is required';
  else if (clientName.length > 100) errors.client_name = 'Client name must be 100 characters or fewer';

  if (!clientEmail) errors.client_email = 'Email is required';
  else if (clientEmail.length > 150 || !EMAIL_PATTERN.test(clientEmail)) {
    errors.client_email = 'Email is not valid';
  }

  if (isBlank(body.service_id)) errors.service_id = 'Service is required';
  else if (!Number.isInteger(serviceId) || serviceId < 1) errors.service_id = 'Service is not valid';

  if (!bookingDate) errors.booking_date = 'Date is required';
  else if (!isRealDate(bookingDate)) errors.booking_date = 'Date must be a valid YYYY-MM-DD date';
  else if (bookingDate < today()) errors.booking_date = 'Date cannot be in the past';

  if (!bookingTime) errors.booking_time = 'Time is required';
  else if (!TIME_PATTERN.test(bookingTime)) errors.booking_time = 'Time must use the HH:MM format';

  if (Object.keys(errors).length > 0) throw new HttpError(400, 'Invalid booking data', errors);

  return { clientName, clientEmail, serviceId, bookingDate, bookingTime };
}
