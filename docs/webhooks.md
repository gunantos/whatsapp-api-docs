---
sidebar_position: 6
---

# Webhooks

Set up webhooks to receive real-time notifications about WhatsApp events.

## Setting Up Webhooks

### Create Webhook

```bash
curl -X POST https://api.whatsapp.com/v1/webhooks \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "url": "https://your-app.com/webhook",
    "events": ["message", "message_status", "group_event"]
  }'
```

Response:
```json
{
  "success": true,
  "webhook_id": "webhook_123",
  "secret": "webhook_secret_key"
}
```

### Webhook Events

Available events:
- `message`: New message received
- `message_status`: Message status update
- `group_event`: Group activity
- `session_event`: Session status change
- `business_event`: Business profile updates

## Webhook Payloads

### Message Event

```json
{
  "event": "message",
  "timestamp": "2023-01-01T12:00:00Z",
  "data": {
    "from": "1234567890",
    "message": {
      "type": "text",
      "text": "Hello!"
    },
    "message_id": "wamid.HBgLMTIzNDU2Nzg5MA=="
  }
}
```

### Message Status Event

```json
{
  "event": "message_status",
  "timestamp": "2023-01-01T12:01:00Z",
  "data": {
    "message_id": "wamid.HBgLMTIzNDU2Nzg5MA==",
    "status": "delivered",
    "recipient": "1234567890"
  }
}
```

### Group Event

```json
{
  "event": "group_event",
  "timestamp": "2023-01-01T12:02:00Z",
  "data": {
    "group_id": "group_123",
    "event_type": "participant_added",
    "participant": "1234567890",
    "actor": "0987654321"
  }
}
```

## Verifying Webhooks

To verify webhook authenticity:

1. Extract the `X-Webhook-Signature` header
2. Compute HMAC-SHA256 of the payload using your webhook secret
3. Compare with the signature

Example verification code:

```javascript
const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  return signature === `sha256=${digest}`;
}
```

## Handling Webhooks

### Example Webhook Handler (Node.js)

```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.post('/webhook', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = JSON.stringify(req.body);
  
  if (!verifyWebhook(payload, signature, WEBHOOK_SECRET)) {
    return res.status(401).send('Invalid signature');
  }
  
  const { event, data } = req.body;
  
  switch (event) {
    case 'message':
      handleMessage(data);
      break;
    case 'message_status':
      handleMessageStatus(data);
      break;
    case 'group_event':
      handleGroupEvent(data);
      break;
  }
  
  res.status(200).send('OK');
});

function handleMessage(data) {
  console.log('New message from', data.from);
  // Process the message
}

function handleMessageStatus(data) {
  console.log('Message', data.message_id, 'status:', data.status);
  // Update message status
}

function handleGroupEvent(data) {
  console.log('Group event:', data.event_type);
  // Handle group event
}

app.listen(3000, () => {
  console.log('Webhook server running on port 3000');
});
```

## Managing Webhooks

### List Webhooks

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/webhooks
```

### Update Webhook

```bash
curl -X PUT https://api.whatsapp.com/v1/webhooks/WEBHOOK_ID \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "url": "https://new-url.com/webhook",
    "events": ["message", "message_status"]
  }'
```

### Delete Webhook

```bash
curl -X DELETE https://api.whatsapp.com/v1/webhooks/WEBHOOK_ID \
  -H "X-API-KEY: YOUR_API_KEY"
```

## Webhook Delivery

### Retry Policy

- First retry: 1 minute after failure
- Second retry: 5 minutes after failure
- Third retry: 15 minutes after failure
- After 3 failures: webhook is disabled

### Delivery Status

Check webhook delivery status:

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/webhooks/WEBHOOK_ID/delivery
```

Response:
```json
{
  "webhook_id": "webhook_123",
  "status": "active",
  "last_delivery": "2023-01-01T12:00:00Z",
  "delivery_count": 150,
  "failure_count": 2
}
```

## Error Handling

### Invalid Webhook URL

```json
{
  "error": "Invalid webhook URL",
  "code": 400
}
```

### Webhook Verification Failed

```json
{
  "error": "Webhook verification failed",
  "code": 400
}
```

### Too Many Webhooks

```json
{
  "error": "Maximum webhooks reached",
  "code": 400,
  "limit": 5
}
```