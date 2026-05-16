import amqp from 'amqplib';
import { RABBITMQ_URL, RESERVATION_QUEUE } from '../../config/rabbitmq.js';

export async function publishReservation(reservation) {
  let connection;

  try {
    connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue(RESERVATION_QUEUE, { durable: true });

    const message = {
      type: 'reservation.created',
      createdAt: new Date().toISOString(),
      reservation
    };

    channel.sendToQueue(
      RESERVATION_QUEUE,
      Buffer.from(JSON.stringify(message)),
      { persistent: true, contentType: 'application/json' }
    );

    console.log(`Reservation envoyee dans la queue "${RESERVATION_QUEUE}"`);
    await channel.close();
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const demoReservation = {
    id: `demo-${Date.now()}`,
    clientEmail: 'client@example.com',
    roomId: 'suite-101',
    arrivalDate: '2026-05-10',
    departureDate: '2026-05-12',
    guests: 2
  };

  publishReservation(demoReservation).catch((error) => {
    console.error('Erreur lors de l envoi RabbitMQ:', error.message);
    process.exitCode = 1;
  });
}
