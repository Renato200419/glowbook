export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
}

// Express recognises error handlers by their four arguments.
export function errorHandler(error, req, res, next) {
  // body-parser and HttpError both set `status`; anything else is unexpected.
  const status = error.status ?? 500;

  if (status >= 500) {
    console.error(error);
    return res.status(500).json({ message: 'Unexpected server error' });
  }

  const message = error.type === 'entity.parse.failed' ? 'Request body is not valid JSON' : error.message;
  res.status(status).json({ message, errors: error.errors });
}
