---
sidebar_position: 5
---

# Business Features

Access WhatsApp Business API features for enterprise solutions.

## Business Profile

### Get Business Profile

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/business/profile
```

Response:
```json
{
  "business_name": "My Business",
  "email": "contact@business.com",
  "website": "https://business.com",
  "address": "123 Business St",
  "description": "We provide great services",
  "vertical": "Professional Services"
}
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

## Message Templates

### Create Template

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

## Catalog Management

### Get Catalog

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/business/catalog
```

### Add Product to Catalog

```bash
curl -X POST https://api.whatsapp.com/v1/business/catalog/products \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "Product Name",
    "description": "Product description",
    "price": 19.99,
    "currency": "USD",
    "image_url": "https://example.com/product.jpg",
    "url": "https://example.com/product"
  }'
```

## Analytics

### Get Message Analytics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/business/analytics/messages?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "sent": 1500,
  "delivered": 1450,
  "read": 1200,
  "failed": 50,
  "conversations_started": 300
}
```

### Get Conversation Analytics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/business/analytics/conversations?start_date=2023-01-01&end_date=2023-01-31"
```

## Two-Way Communication

### Mark Message as Read

```bash
curl -X POST https://api.whatsapp.com/v1/business/messages/MESSAGE_ID/read \
  -H "X-API-KEY: YOUR_API_KEY"
```

### Send Away Message

```bash
curl -X POST https://api.whatsapp.com/v1/business/away_message \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "message": "We are currently away. We will reply soon.",
    "enabled": true
  }'
```

## Error Handling

### Business Account Required

```json
{
  "error": "Business account required",
  "code": 403
}
```

### Template Not Approved

```json
{
  "error": "Template not approved",
  "code": 400,
  "template_status": "pending"
}
```

### Catalog Limit Exceeded

```json
{
  "error": "Catalog limit exceeded",
  "code": 400,
  "limit": 1000
}
```