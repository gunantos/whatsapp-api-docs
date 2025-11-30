---
sidebar_position: 2
---

# Sessions

Sessions represent active WhatsApp connections. You need a session to send and receive messages.

## Creating a Session

```bash
curl -X POST https://api.whatsapp.com/v1/sessions \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{}'
```

Response:
```json
{
  "success": true,
  "session_id": "session_123",
  "status": "connecting",
  "qr_code": "base64_encoded_qr_code"
}
```

## Connecting to WhatsApp

1. Decode the QR code from the response
2. Open WhatsApp on your phone
3. Go to Settings > Linked Devices
4. Scan the QR code

## Session Status

Check your session status:

```bash
curl -H "X-API-KEY: YOUR_API_KEY" https://api.whatsapp.com/v1/sessions/status
```

Possible statuses:
- `connecting`: Waiting for QR scan
- `connected`: Active session
- `disconnected`: Session ended
- `reconnecting`: Attempting to reconnect

## Managing Sessions

### Logout

```bash
curl -X POST https://api.whatsapp.com/v1/sessions/logout \
  -H "X-API-KEY: YOUR_API_KEY"
```

### Restart

```bash
curl -X POST https://api.whatsapp.com/v1/sessions/restart \
  -H "X-API-KEY: YOUR_API_KEY"
```

### Delete

```bash
curl -X DELETE https://api.whatsapp.com/v1/sessions \
  -H "X-API-KEY: YOUR_API_KEY"
```

## Session Errors

### Session Not Found

```json
{
  "error": "Session not found",
  "code": 404
}
```

### QR Code Expired

```json
{
  "error": "QR code expired",
  "code": 400
}
```

### Connection Failed

```json
{
  "error": "Connection failed",
  "code": 500
}
```