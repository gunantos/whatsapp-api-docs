---
sidebar_position: 3
---

# Messages

Send and receive WhatsApp messages through the API.

## Sending Messages

### Text Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "text": "Hello from WhatsApp API!"
  }'
```

### Media Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "type": "image",
    "media_url": "https://example.com/image.jpg",
    "caption": "Check this image!"
  }'
```

### Location Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "type": "location",
    "latitude": 37.7749,
    "longitude": -122.4194,
    "name": "San Francisco"
  }'
```

## Message Types

- `text`: Plain text messages
- `image`: Images (JPG, PNG)
- `video`: Videos (MP4, 3GP)
- `audio`: Audio files (MP3, OGG)
- `document`: Documents (PDF, DOC, etc.)
- `location`: Location sharing
- `contact`: Contact cards
- `sticker`: WhatsApp stickers

## Receiving Messages

Set up webhooks to receive incoming messages:

```bash
curl -X POST https://api.whatsapp.com/v1/webhooks \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "url": "https://your-app.com/webhook",
    "events": ["message"]
  }'
```

Webhook payload example:
```json
{
  "event": "message",
  "data": {
    "from": "1234567890",
    "message": {
      "type": "text",
      "text": "Hello back!"
    },
    "timestamp": "2023-01-01T12:00:00Z"
  }
}
```

## Message Status

Track message delivery status:

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/messages/MESSAGE_ID/status
```

Possible statuses:
- `sent`: Message sent to WhatsApp
- `delivered`: Message delivered to device
- `read`: Message read by recipient
- `failed`: Message failed to send

## Error Handling

### Invalid Recipient

```json
{
  "error": "Invalid recipient",
  "code": 400
}
```

### Message Too Long

```json
{
  "error": "Message too long",
  "code": 400,
  "max_length": 4096
}
```

### Media Upload Failed

```json
{
  "error": "Media upload failed",
  "code": 500
}
```