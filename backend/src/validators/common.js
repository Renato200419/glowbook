export const toText = (value) => (typeof value === 'string' ? value.trim() : '');

export const isBlank = (value) =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
