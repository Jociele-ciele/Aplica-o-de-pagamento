const express = require('express');
const { v4: uuidv4 } = require('uuid');
const repo = require('./repository');
const amqp = require('./amqp');

const router = express.Router();

router.post('/payments', async (req, res) => {
  try {
    const { user_id, amount, currency } = req.body;
    const id = uuidv4();
    const tx = { id, user_id, amount, currency: currency || 'BRL', status: 'pending' };
    await repo.createTransaction(tx);

    amqp.publish('transactions.requested', {
      id, user_id, amount, currency: tx.currency, created_at: new Date().toISOString()
    });

    setTimeout(async () => {
      try {
        await repo.updateTransactionStatus(id, 'success');
        amqp.publish('transactions.confirmed', {
          id, user_id, amount, currency: tx.currency, status: 'success', confirmed_at: new Date().toISOString()
        });
      } catch (err) {
        console.error('Erro no processamento simulado', err);
        await repo.updateTransactionStatus(id, 'failed');
      }
    }, 3000);

    res.status(202).json({ id, status: 'pending' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  }
});

router.get('/payments/:id', async (req, res) => {
  const tx = await repo.getTransaction(req.params.id);
  if (!tx) return res.status(404).json({ error: 'not found' });
  res.json(tx);
});

module.exports = router;
