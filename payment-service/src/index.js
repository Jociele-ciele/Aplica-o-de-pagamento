const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');
const amqp = require('./amqp');

const PORT = process.env.PORT || 3001;

async function init() {
  try {
    await amqp.connect();
    console.log('AMQP connected');
  } catch (err) {
    console.error('AMQP connection failed', err);
    process.exit(1);
  }

  const app = express();
  app.use(bodyParser.json());
  app.use(routes);

  app.listen(PORT, () => console.log(`Payment service listening on ${PORT}`));
}

init();

