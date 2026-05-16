import "../../config/env.js";
import { db } from "../config/db.js";

const TABLE_NAME = process.env.RESERVATIONS_TABLE || "t_reservations";

function toMysqlDate(value) {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
}

function toMysqlDateTime(value) {
  if (!value) {
    return new Date();
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function normaliserStatus(status) {
  const value = String(status || "").trim().toLowerCase();

  if (value.includes("valid")) return "Validee";
  if (value.includes("refus")) return "Refusee";
  return "En attente";
}

function normaliserReservationInput(reservation) {
  const adults = Number(reservation.adults ?? 1);
  const children = Number(reservation.children ?? 0);
  const arrival = toMysqlDate(
    reservation.arrival_date ?? reservation.arrival ?? reservation.checkin,
  );
  const departure = toMysqlDate(
    reservation.departure_date ?? reservation.departure ?? reservation.checkout,
  );

  const nights =
    Number(reservation.nights) ||
    (arrival && departure
      ? Math.max(
          1,
          Math.round(
            (new Date(`${departure}T00:00:00`) -
              new Date(`${arrival}T00:00:00`)) /
              86400000,
          ),
        )
      : 1);

  return {
    id: reservation.id ? Number(reservation.id) : null,
    reservation_uuid:
      reservation.reservation_uuid ??
      reservation.uuid ??
      reservation.externalId ??
      reservation.id ??
      null,
    user_external_id:
      reservation.user_external_id ?? reservation.userId ?? reservation.user_id ?? "unknown",
    client_email: reservation.client_email ?? reservation.clientEmail ?? "",
    client_first_name:
      reservation.client_first_name ?? reservation.clientFirstName ?? "",
    client_last_name:
      reservation.client_last_name ?? reservation.clientLastName ?? "",
    client_name:
      reservation.client_name ??
      [reservation.clientFirstName, reservation.clientLastName]
        .filter(Boolean)
        .join(" ")
        .trim(),
    client_phone: reservation.client_phone ?? reservation.clientPhone ?? null,
    room_slug: reservation.room_slug ?? reservation.roomSlug ?? reservation.room_type ?? null,
    room_name:
      reservation.room_name ??
      reservation.roomName ??
      reservation.room_type ??
      reservation.room_number ??
      "Chambre",
    room_number: reservation.room_number ?? reservation.roomNumber ?? null,
    room_type: reservation.room_type ?? reservation.roomType ?? reservation.roomSlug ?? null,
    capacity: Number(reservation.capacity ?? (adults + children) ?? 1),
    arrival_date: arrival,
    departure_date: departure,
    adults,
    children,
    guests: Number(reservation.guests ?? adults + children),
    nights,
    base_price: Number(reservation.base_price ?? reservation.basePrice ?? 0),
    total_price: Number(reservation.total_price ?? reservation.totalPrice ?? 0),
    reservation_date: toMysqlDateTime(
      reservation.reservation_date ?? reservation.reservationDate ?? reservation.receivedAt,
    ),
    status: normaliserStatus(reservation.status),
  };
}

function mapperReservation(row) {
  const clientName =
    row.client_name ||
    [row.client_first_name, row.client_last_name].filter(Boolean).join(" ").trim();

  return {
    ...row,
    reservationUuid: row.reservation_uuid,
    userExternalId: row.user_external_id,
    clientEmail: row.client_email,
    clientFirstName: row.client_first_name,
    clientLastName: row.client_last_name,
    clientName,
    clientPhone: row.client_phone,
    roomSlug: row.room_slug,
    roomName: row.room_name,
    roomNumber: row.room_number,
    roomType: row.room_type,
    arrival: row.arrival_date,
    departure: row.departure_date,
    basePrice: row.base_price,
    totalPrice: row.total_price,
    reservationDate: row.reservation_date,
  };
}

export async function enregistrerReservation(reservation) {
  const payload = normaliserReservationInput(reservation);

  if (payload.id) {
    await db.query(
      `UPDATE ${TABLE_NAME}
       SET reservation_uuid=?, user_external_id=?, client_email=?, client_first_name=?, client_last_name=?,
           client_name=?, client_phone=?, room_slug=?, room_name=?, room_number=?, room_type=?, capacity=?,
           arrival_date=?, departure_date=?, adults=?, children=?, guests=?, nights=?, base_price=?,
           total_price=?, reservation_date=?, status=?
       WHERE id=?`,
      [
        payload.reservation_uuid,
        payload.user_external_id,
        payload.client_email,
        payload.client_first_name,
        payload.client_last_name,
        payload.client_name,
        payload.client_phone,
        payload.room_slug,
        payload.room_name,
        payload.room_number,
        payload.room_type,
        payload.capacity,
        payload.arrival_date,
        payload.departure_date,
        payload.adults,
        payload.children,
        payload.guests,
        payload.nights,
        payload.base_price,
        payload.total_price,
        payload.reservation_date,
        payload.status,
        payload.id,
      ],
    );

    return recupererReservationParId(payload.id);
  }

  const [result] = await db.query(
    `INSERT INTO ${TABLE_NAME}
     (reservation_uuid, user_external_id, client_email, client_first_name, client_last_name, client_name,
      client_phone, room_slug, room_name, room_number, room_type, capacity, arrival_date, departure_date,
      adults, children, guests, nights, base_price, total_price, reservation_date, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.reservation_uuid,
      payload.user_external_id,
      payload.client_email,
      payload.client_first_name,
      payload.client_last_name,
      payload.client_name,
      payload.client_phone,
      payload.room_slug,
      payload.room_name,
      payload.room_number,
      payload.room_type,
      payload.capacity,
      payload.arrival_date,
      payload.departure_date,
      payload.adults,
      payload.children,
      payload.guests,
      payload.nights,
      payload.base_price,
      payload.total_price,
      payload.reservation_date,
      payload.status,
    ],
  );

  return recupererReservationParId(result.insertId);
}

export async function listerReservations(filter = {}) {
  let query = `SELECT * FROM ${TABLE_NAME}`;
  const params = [];

  if (filter.status) {
    query += " WHERE LOWER(status) = LOWER(?)";
    params.push(normaliserStatus(filter.status));
  }

  query += " ORDER BY reservation_date DESC, id DESC";

  const [rows] = await db.query(query, params);
  return rows.map(mapperReservation);
}

export async function recupererReservationParId(id) {
  const [rows] = await db.query(`SELECT * FROM ${TABLE_NAME} WHERE id = ?`, [id]);
  return rows.length ? mapperReservation(rows[0]) : null;
}

export async function changerStatusReservation(id, status, updates = {}) {
  const fields = [];
  const values = [];

  const columnMapping = {
    alternativeRoomName: "alternative_room_name",
    alternativeArrival: "alternative_arrival",
    alternativeDeparture: "alternative_departure",
    refusalReason: "refusal_reason",
  };

  for (const [key, value] of Object.entries(updates)) {
    const column = columnMapping[key] || key;
    fields.push(`${column}=?`);
    values.push(value);
  }

  values.push(normaliserStatus(status));
  values.push(id);

  await db.query(
    `UPDATE ${TABLE_NAME}
     SET ${fields.length ? `${fields.join(", ")}, ` : ""}status=?
     WHERE id=?`,
    values,
  );

  return recupererReservationParId(id);
}
