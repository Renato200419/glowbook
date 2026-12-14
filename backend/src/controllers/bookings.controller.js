import { pool } from '../config/db.js';
import { HttpError } from '../utils/http-error.js';
import { validateBooking } from '../validators/booking.validator.js';

const SELECT_BOOKINGS = `
  SELECT b.id, b.client_name, b.client_email, b.service_id, b.booking_date,
         TIME_FORMAT(b.booking_time, '%H:%i') AS booking_time, b.status,
         s.name AS service_name, s.price AS service_price, s.duration AS service_duration
  FROM bookings b
  INNER JOIN services s ON s.id = b.service_id`;

export async function listBookings(req, res) {
  const [rows] = await pool.query(`${SELECT_BOOKINGS} ORDER BY b.booking_date, b.booking_time, b.id`);
  res.json(rows);
}

export async function createBooking(req, res) {
  const { clientName, clientEmail, serviceId, bookingDate, bookingTime } = validateBooking(req.body);

  const [services] = await pool.execute('SELECT id FROM services WHERE id = ?', [serviceId]);
  if (services.length === 0) {
    throw new HttpError(404, 'Service not found', { service_id: 'The selected service does not exist' });
  }

  const [result] = await pool.execute(
    `INSERT INTO bookings (client_name, client_email, service_id, booking_date, booking_time)
     VALUES (?, ?, ?, ?, ?)`,
    [clientName, clientEmail, serviceId, bookingDate, bookingTime],
  );
  const [rows] = await pool.execute(`${SELECT_BOOKINGS} WHERE b.id = ?`, [result.insertId]);

  res.status(201).json(rows[0]);
}
