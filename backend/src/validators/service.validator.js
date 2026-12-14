import { HttpError } from '../utils/http-error.js';
import { isBlank, toText } from './common.js';

export function validateService(body = {}) {
  const errors = {};
  const name = toText(body.name);
  const description = toText(body.description);
  const price = Number(body.price);
  const duration = Number(body.duration);

  if (!name) errors.name = 'Name is required';
  else if (name.length > 100) errors.name = 'Name must be 100 characters or fewer';

  if (!description) errors.description = 'Description is required';
  else if (description.length > 1000) errors.description = 'Description must be 1000 characters or fewer';

  if (isBlank(body.price)) errors.price = 'Price is required';
  else if (!Number.isFinite(price) || price < 0 || price > 99999999.99) {
    errors.price = 'Price must be a number, 0 or greater';
  }

  if (isBlank(body.duration)) errors.duration = 'Duration is required';
  else if (!Number.isInteger(duration) || duration < 1 || duration > 1440) {
    errors.duration = 'Duration must be a whole number of minutes between 1 and 1440';
  }

  if (Object.keys(errors).length > 0) throw new HttpError(400, 'Invalid service data', errors);

  return { name, description, price, duration };
}
