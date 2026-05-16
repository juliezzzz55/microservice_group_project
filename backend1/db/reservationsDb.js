import '../../config/env.js';
import pg from 'pg';
import { getEnv } from '../../config/env.js';

const { Pool } = pg;

const pool = new Pool({
  connectionString: getEnv('DATABASE_URL')
});

let initPromise;

function toReservation(row) {
  return {
    id: row.id,
    userId: row.user_id,
    clientFirstName: row.client_first_name,
    clientLastName: row.client_last_name,
    clientEmail: row.client_email,
    clientPhone: row.client_phone,
    roomSlug: row.room_slug,
    roomName: row.room_name,
    arrival: row.arrival,
    departure: row.departure,
    adults: row.adults,
    children: row.children,
    travelers: row.travelers,
    nights: row.nights,
    basePrice: row.base_price,
    totalPrice: row.total_price,
    status: row.status,
    createdAt: row.created_at
  };
}

async function initReservationsTable() {
  if (!initPromise) {
    initPromise = pool.query(`
      CREATE TABLE IF NOT EXISTS reservations (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        client_first_name TEXT NOT NULL,
        client_last_name TEXT NOT NULL,
        client_email TEXT NOT NULL,
        client_phone TEXT DEFAULT '',
        room_slug TEXT NOT NULL,
        room_name TEXT NOT NULL,
        arrival DATE NOT NULL,
        departure DATE NOT NULL,
        adults INTEGER NOT NULL,
        children INTEGER NOT NULL,
        travelers TEXT NOT NULL,
        nights INTEGER NOT NULL,
        base_price INTEGER NOT NULL,
        total_price INTEGER NOT NULL,
        status TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
  }

  await initPromise;
}

export async function enregistrerReservation(reservation) {
  await initReservationsTable();

  const result = await pool.query(
    `
      INSERT INTO reservations (
        id, user_id, client_first_name, client_last_name, client_email, client_phone,
        room_slug, room_name, arrival, departure, adults, children, travelers,
        nights, base_price, total_price, status, created_at
      )
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18
      )
      RETURNING
        id,
        user_id,
        client_first_name,
        client_last_name,
        client_email,
        client_phone,
        room_slug,
        room_name,
        arrival::text,
        departure::text,
        adults,
        children,
        travelers,
        nights,
        base_price,
        total_price,
        status,
        created_at
    `,
    [
      reservation.id,
      reservation.userId,
      reservation.clientFirstName,
      reservation.clientLastName,
      reservation.clientEmail,
      reservation.clientPhone,
      reservation.roomSlug,
      reservation.roomName,
      reservation.arrival,
      reservation.departure,
      reservation.adults,
      reservation.children,
      reservation.travelers,
      reservation.nights,
      reservation.basePrice,
      reservation.totalPrice,
      reservation.status,
      reservation.createdAt
    ]
  );

  return toReservation(result.rows[0]);
}

export async function listerReservationsParUtilisateur(userId) {
  await initReservationsTable();

  const result = await pool.query(
    `
      SELECT
        id,
        user_id,
        client_first_name,
        client_last_name,
        client_email,
        client_phone,
        room_slug,
        room_name,
        arrival::text,
        departure::text,
        adults,
        children,
        travelers,
        nights,
        base_price,
        total_price,
        status,
        created_at
      FROM reservations
      WHERE user_id = $1
      ORDER BY created_at DESC
    `,
    [userId]
  );

  return result.rows.map(toReservation);
}
