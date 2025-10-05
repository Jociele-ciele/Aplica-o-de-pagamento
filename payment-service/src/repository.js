const pool = require('./db');

async function createTransaction(tx) {
  const query = `INSERT INTO transactions(id, user_id, amount, currency, status, created_at, updated_at)
                 VALUES($1,$2,$3,$4,$5,now(),now())`;
  await pool.query(query, [tx.id, tx.user_id, tx.amount, tx.currency, tx.status]);
}

async function updateTransactionStatus(id, status) {
  const q = `UPDATE transactions SET status=$1, updated_at=now() WHERE id=$2`;
  await pool.query(q, [status, id]);
}

async function getTransaction(id) {
  const res = await pool.query('SELECT * FROM transactions WHERE id=$1', [id]);
  return res.rows[0];
}

module.exports = { createTransaction, updateTransactionStatus, getTransaction };
