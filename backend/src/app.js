import cors from 'cors';
import express from 'express';
import { errorHandler, notFound } from './middleware/error-handler.js';
import bookingsRoutes from './routes/bookings.routes.js';
import servicesRoutes from './routes/services.routes.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:4200' }));
  app.use(express.json());

  app.use('/api/services', servicesRoutes);
  app.use('/api/bookings', bookingsRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
