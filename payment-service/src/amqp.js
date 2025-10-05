const amqplib = require('amqplib');
const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';

let channel;

async function connect() {
  const conn = await amqplib.connect(RABBITMQ_URL);
  channel = await conn.createChannel();
  await channel.assertExchange('transactions', 'topic', { durable: true });
}

function publish(routingKey, message) {
  if (!channel) throw new Error('AMQP not connected');
  const payload = Buffer.from(JSON.stringify(message));
  channel.publish('transactions', routingKey, payload, { persistent: true });
}

module.exports = { connect, publish };
