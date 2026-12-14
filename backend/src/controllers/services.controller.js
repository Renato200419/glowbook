import { pool } from '../config/db.js';
import { validateService } from '../validators/service.validator.js';

const SELECT_SERVICES = 'SELECT id, name, description, price, duration FROM services';

export async function listServices(req, res) {
  const [rows] = await pool.query(`${SELECT_SERVICES} ORDER BY name, id`);
  res.json(rows);
}

export async function createService(req, res) {
  const { name, description, price, duration } = validateService(req.body);

  const [result] = await pool.execute(
    'INSERT INTO services (name, description, price, duration) VALUES (?, ?, ?, ?)',
    [name, description, price, duration],
  );
  const [rows] = await pool.execute(`${SELECT_SERVICES} WHERE id = ?`, [result.insertId]);

  res.status(201).json(rows[0]);
}
