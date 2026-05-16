import "../../config/env.js";
import amqp from "amqplib";
import logger from "../../ressources/logger.js";
import {
  enregistrerReservation,
  changerStatusReservation,
  listerReservations,
  recupererReservationParId,
} from "../models/reservationModel.js";
import { sendEmail } from "../services/serviceMail.js";
import { genererFacturePdf } from "../services/pdfService.js";
import { getEnv } from "../../config/env.js";

const RABBITMQ_URL = getEnv("RABBITMQ_URL");
const RESERVATION_QUEUE = getEnv("RESERVATION_QUEUE", "reservations");

function extraireReservation(message) {
  if (message?.reservation) {
    return message.reservation;
  }

  return message;
}

function normaliserPayloadReservation(message) {
  const reservation = extraireReservation(message);
  const client = reservation.client || reservation.customer || {};
  const room = reservation.room || {};

  return {
    ...reservation,
    user_external_id:
      reservation.user_external_id ?? reservation.userId ?? reservation.user_id,
    client_email:
      reservation.client_email ?? reservation.clientEmail ?? client.email,
    client_first_name:
      reservation.client_first_name ?? reservation.clientFirstName ?? client.firstName,
    client_last_name:
      reservation.client_last_name ?? reservation.clientLastName ?? client.lastName,
    client_phone:
      reservation.client_phone ?? reservation.clientPhone ?? client.phone,
    room_slug: reservation.room_slug ?? reservation.roomSlug ?? room.slug,
    room_name: reservation.room_name ?? reservation.roomName ?? room.name,
    room_number: reservation.room_number ?? reservation.roomNumber ?? room.number,
    room_type: reservation.room_type ?? reservation.roomType ?? room.type,
    arrival_date:
      reservation.arrival_date ?? reservation.arrival ?? reservation.checkin,
    departure_date:
      reservation.departure_date ?? reservation.departure ?? reservation.checkout,
    reservation_date:
      reservation.reservation_date ??
      reservation.reservationDate ??
      reservation.createdAt,
  };
}

function creerTexteConfirmation(reservation) {
  return [
    `Bonjour ${reservation.clientFirstName || ""} ${reservation.clientLastName || ""}`.trim(),
    "",
    "Votre reservation a ete confirmee.",
    `Chambre: ${reservation.roomName || reservation.roomSlug || "-"}`,
    `Arrivee: ${reservation.arrival || "-"}`,
    `Depart: ${reservation.departure || "-"}`,
    `Total: ${Number(reservation.totalPrice || 0).toFixed(2)} CHF`,
    "",
    "La facture PDF est jointe a cet email.",
    "",
    "L'equipe JULEMMA Hotel",
  ].join("\n");
}

function creerTexteRefus(reservation, alternative = {}) {
  const lignes = [
    `Bonjour ${reservation.clientFirstName || ""} ${reservation.clientLastName || ""}`.trim(),
    "",
    "Nous ne pouvons malheureusement pas confirmer votre reservation pour les dates demandees.",
  ];

  if (alternative.roomName || alternative.arrival || alternative.departure) {
    lignes.push("");
    lignes.push("Nous vous proposons l'alternative suivante :");
    lignes.push(
      `Chambre: ${alternative.roomName || reservation.roomName || "-"}`,
    );
    lignes.push(
      `Arrivee: ${alternative.arrival || reservation.arrival || "-"}`,
    );
    lignes.push(
      `Depart: ${alternative.departure || reservation.departure || "-"}`,
    );
  }

  if (alternative.message) {
    lignes.push("");
    lignes.push(alternative.message);
  }

  lignes.push("");
  lignes.push("L'equipe JULEMMA Hotel");

  return lignes.join("\n");
}

export async function getNombreReservationEnAttente(_req, res) {
  logger.info('Nombre de réservations en attente demandé');
  let connection;
  let channel;

  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    const queueInfo = await channel.assertQueue(RESERVATION_QUEUE, {
      durable: true,
    });

    logger.info({ count: queueInfo.messageCount }, 'Réservations en attente');
    return res
      .status(200)
      .json({ nombreReservationsEnAttente: queueInfo.messageCount });
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la lecture de la file RabbitMQ.",
      error: error.message,
    });
  } finally {
    try {
      if (channel) await channel.close();
      if (connection) await connection.close();
    } catch (_closeError) {
      // Rien a faire si RabbitMQ est deja ferme.
    }
  }
}

export async function consommerReservation(_req, res) {
  logger.info('Consommation réservation depuis RabbitMQ');
  let connection;
  let channel;

  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    await channel.assertQueue(RESERVATION_QUEUE, { durable: true });

    const msg = await channel.get(RESERVATION_QUEUE, { noAck: false });

    if (!msg) {
      return res
        .status(200)
        .json({ message: "Aucune reservation en attente." });
    }

    const payload = JSON.parse(msg.content.toString());
    const reservation = normaliserPayloadReservation(payload);
    const savedReservation = await enregistrerReservation({
      ...reservation,
      status: reservation.status || "En attente",
      receivedAt: new Date().toISOString(),
    });

    channel.ack(msg);

    return res.status(200).json({
      message: "Reservation consommee et enregistree.",
      reservation: savedReservation,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la consommation de la reservation.",
      error: error.message,
    });
  } finally {
    try {
      if (channel) await channel.close();
      if (connection) await connection.close();
    } catch (_closeError) {
      // Rien a faire si RabbitMQ est deja ferme.
    }
  }
}

export async function getReservations(req, res) {
  logger.info({ query: req.query }, 'Liste des réservations demandée');
  try {
    const { status } = req.query;
    const reservations = await listerReservations(status ? { status } : {});

    logger.info({ count: reservations.length }, 'Réservations récupérées');
    return res.status(200).json({ reservations });
  } catch (error) {
    logger.error({ err: error.message }, 'Erreur getReservations');
    return res.status(500).json({
      message: "Erreur lors de la lecture des reservations.",
      error: error.message,
    });
  }
}

export async function accepterReservation(req, res) {
  logger.info({ id: req.params.id }, 'Acceptation réservation');
  try {
    const { id } = req.params;
    const reservation = await recupererReservationParId(id);

    if (!reservation) {
      return res.status(404).json({ message: "Reservation introuvable." });
    }

    const updatedReservation = await changerStatusReservation(id, "Validee");
    const pdfBuffer = genererFacturePdf(updatedReservation);
    let emailWarning = null;

    try {
      await sendEmail({
        to: updatedReservation.clientEmail,
        subject: `Confirmation de reservation ${updatedReservation.id}`,
        text: creerTexteConfirmation(updatedReservation),
        attachments: [
          {
            filename: `facture-${updatedReservation.id}.pdf`,
            content: pdfBuffer,
            contentType: "application/pdf",
          },
        ],
      });
    } catch (error) {
      emailWarning = error.message;
    }

    return res.status(200).json({
      message: emailWarning
        ? "Reservation validee, mais l'email de confirmation n'a pas pu etre envoye."
        : "Reservation validee et email de confirmation envoye.",
      reservation: updatedReservation,
      warning: emailWarning,
    });
  } catch (error) {
    logger.error({ err: error.message, id: req.params.id }, 'Erreur accepterReservation');
    return res.status(500).json({
      message: "Erreur lors de la validation de la reservation.",
      error: error.message,
    });
  }
}

export async function refuserReservation(req, res) {
  logger.info({ id: req.params.id }, 'Refus réservation');
  try {
    const { id } = req.params;
    const alternative = req.body || {};
    const reservation = await recupererReservationParId(id);

    if (!reservation) {
      return res.status(404).json({ message: "Reservation introuvable." });
    }

    const updatedReservation = await changerStatusReservation(id, "Refusee", {
      alternativeRoomName: alternative.roomName || null,
      alternativeArrival: alternative.arrival || null,
      alternativeDeparture: alternative.departure || null,
      refusalReason: alternative.message || null,
    });
    let emailWarning = null;

    try {
      await sendEmail({
        to: updatedReservation.clientEmail,
        subject: `Reservation ${updatedReservation.id} - proposition alternative`,
        text: creerTexteRefus(updatedReservation, alternative),
      });
    } catch (error) {
      emailWarning = error.message;
    }

    return res.status(200).json({
      message: emailWarning
        ? "Reservation refusee, mais l'email n'a pas pu etre envoye."
        : "Reservation refusee et proposition envoyee par email.",
      reservation: updatedReservation,
      warning: emailWarning,
    });
  } catch (error) {
    logger.error({ err: error.message, id: req.params.id }, 'Erreur refuserReservation');
    return res.status(500).json({
      message: "Erreur lors du refus de la reservation.",
      error: error.message,
    });
  }
}
