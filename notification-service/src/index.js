const express = require('express');
const amqp = require('./amqp');
const { handler } = require('./consumer');

const PORT = process.env.PORT || 3002;

async function init() {
  const app = express();
  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.listen(PORT, () => console.log(`Notification service listening on ${PORT}`));

  try {
    const { queue } = await amqp.connect();
    console.log('AMQP connected and queue bound');
    amqp.consume(queue, handler);
  } catch (err) {
    console.error('AMQP connection failed', err);
    process.exit(1);
  }
}

init();
