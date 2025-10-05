async function handler(routingKey, message) {
  if (routingKey === 'transactions.requested') {
    console.log(`[NOTIF] Recebido pedido de transação ${message.id} para ${message.user_id} - valor: ${message.amount}`);
  } else if (routingKey === 'transactions.confirmed') {
    console.log(`[NOTIF] Transação ${message.id} confirmada com status ${message.status} para ${message.user_id}`);
  } else {
    console.log(`[NOTIF] Mensagem desconhecida ${routingKey}`, message);
  }
}

module.exports = { handler };
