const amqplib = require('amqplib');
const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';
let channel, conn;

async function connect() {
  conn = await amqplib.connect(RABBITMQ_URL);
  channel = await conn.createChannel();
  await channel.assertExchange('transactions', 'topic', { durable: true });

  const q = await channel.assertQueue('', { exclusive: true });
  await channel.bindQueue(q.queue, 'transactions', 'transactions.requested');
  await channel.bindQueue(q.queue, 'transactions', 'transactions.confirmed');

  return { channel, queue: q.queue };
}

function consume(queue, handler) {
  channel.consume(queue, async (msg) => {
    if (msg === null) return;
    try {
      const content = JSON.parse(msg.content.toString());
      await handler(msg.fields.routingKey, content);
      channel.ack(msg);
    } catch (err) {
      console.error('Erro ao processar mensagem', err);
      channel.nack(msg, false, false);
    }
  });
}

module.exports = { connect, consume };
