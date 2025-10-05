# Payment & Notification Services

## Run with Docker Compose
```bash
docker compose up --build
```
Access RabbitMQ UI at http://localhost:15672 (guest/guest)

## Test
```bash
curl -X POST http://localhost:3001/payments   -H "Content-Type: application/json"   -d '{"user_id":"user123","amount":199.90,"currency":"BRL"}'
```
Check logs of notification-service for messages.
