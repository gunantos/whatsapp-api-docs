---
sidebar_position: 1
---

# cURL Examples

This page provides cURL examples for common WhatsApp API operations.

## Authentication

### Check API Status

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/status
```

## Sessions

### Create Session

```bash
curl -X POST https://api.whatsapp.com/v1/sessions \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{}'
```

### Check Session Status

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/sessions/status
```

### Logout Session

```bash
curl -X POST https://api.whatsapp.com/v1/sessions/logout \
  -H "X-API-KEY: YOUR_API_KEY"
```

## Messages

### Send Text Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "text": "Hello from WhatsApp API!"
  }'
```

### Send Image Message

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

### Send Location Message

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

### Send Contact Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "type": "contact",
    "contact": {
      "name": "John Doe",
      "phone": "1234567890",
      "email": "john@example.com",
      "organization": "Example Inc"
    }
  }'
```

### Check Message Status

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/messages/MESSAGE_ID/status
```

## Groups

### Create Group

```bash
curl -X POST https://api.whatsapp.com/v1/groups \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "My Group",
    "participants": ["1234567890", "0987654321"]
  }'
```

### Add Group Participants

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/participants \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "action": "add",
    "participants": ["1234567890"]
  }'
```

### Send Group Message

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "text": "Hello group!"
  }'
```

## Business Features

### Get Business Profile

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/business/profile
```

### Update Business Profile

```bash
curl -X PUT https://api.whatsapp.com/v1/business/profile \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "business_name": "Updated Business Name",
    "email": "new@business.com",
    "description": "Updated description"
  }'
```

### Create Message Template

```bash
curl -X POST https://api.whatsapp.com/v1/business/templates \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "welcome_message",
    "category": "ACCOUNT_UPDATE",
    "language": "en_US",
    "components": [
      {
        "type": "body",
        "text": "Hello {{1}}, welcome to {{2}}!"
      }
    ]
  }'
```

### Send Template Message

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "type": "template",
    "template": {
      "name": "welcome_message",
      "language": "en_US",
      "components": [
        {
          "type": "body",
          "parameters": [
            {"type": "text", "text": "John"},
            {"type": "text", "text": "Our Business"}
          ]
        }
      ]
    }
  }'
```

## Webhooks

### Create Webhook

```bash
curl -X POST https://api.whatsapp.com/v1/webhooks \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "url": "https://your-app.com/webhook",
    "events": ["message", "message_status"]
  }'
```

### List Webhooks

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/webhooks
```

### Delete Webhook

```bash
curl -X DELETE https://api.whatsapp.com/v1/webhooks/WEBHOOK_ID \
  -H "X-API-KEY: YOUR_API_KEY"
```

## Analytics

### Get Message Analytics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/messages?start_date=2023-01-01&end_date=2023-01-31"
```

### Get User Analytics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/users?start_date=2023-01-01&end_date=2023-01-31"
```

### Get Template Analytics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/templates?start_date=2023-01-01&end_date=2023-01-31"
```

## Error Handling

### Common Error Responses

```bash
# Invalid API Key
curl -H "X-API-KEY: INVALID_KEY" \
  https://api.whatsapp.com/v1/status

# Response:
# {
#   "error": "Invalid API key",
#   "code": 401
# }

# Rate Limit Exceeded
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/status

# Response:
# {
#   "error": "Rate limit exceeded",
#   "code": 429,
#   "retry_after": 60
# }

# Session Not Found
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/sessions/status

# Response:
# {
#   "error": "Session not found",
#   "code": 404
# }
```

## Tips for Using cURL

1. **Save API Key in Environment Variable**
   ```bash
   export API_KEY="your_api_key_here"
   curl -H "X-API-KEY: $API_KEY" https://api.whatsapp.com/v1/status
   ```

2. **Use JSON Files for Complex Requests**
   ```bash
   curl -X POST https://api.whatsapp.com/v1/messages \
     -H "Content-Type: application/json" \
     -H "X-API-KEY: $API_KEY" \
     -d @message.json
   ```

3. **Save Responses to File**
   ```bash
   curl -H "X-API-KEY: $API_KEY" \
     https://api.whatsapp.com/v1/status > response.json
   ```

4. **Verbose Output for Debugging**
   ```bash
   curl -v -H "X-API-KEY: $API_KEY" \
     https://api.whatsapp.com/v1/status
   ```

5. **Follow Redirects**
   ```bash
   curl -L -H "X-API-KEY: $API_KEY" \
     https://api.whatsapp.com/v1/status
   ```