---
sidebar_position: 2
---

# Message Templates

Create and manage message templates for your business communications.

## Overview

Message templates are pre-approved message formats that you can use to initiate conversations with users. They're required for business accounts.

## Creating Templates

### Create a Template

```bash
curl -X POST https://api.whatsapp.com/v1/templates \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "appointment_reminder",
    "category": "APPOINTMENT_UPDATE",
    "language": "en_US",
    "components": [
      {
        "type": "header",
        "format": "TEXT",
        "text": "Appointment Reminder"
      },
      {
        "type": "body",
        "text": "Hello {{1}}, this is a reminder for your appointment on {{2}} at {{3}}."
      },
      {
        "type": "footer",
        "text": "Reply STOP to unsubscribe"
      }
    ]
  }'
```

### Template Categories

- `ACCOUNT_UPDATE`: Account-related notifications
- `PAYMENT_UPDATE`: Payment notifications
- `PERSONAL_FINANCE_UPDATE`: Financial updates
- `SHIPPING_UPDATE`: Shipping notifications
- `RESERVATION_UPDATE`: Reservation changes
- `ISSUE_RESOLUTION`: Customer support
- `APPOINTMENT_UPDATE`: Appointment reminders
- `TRANSPORTATION_UPDATE`: Travel updates
- `TICKET_UPDATE`: Event tickets
- `ALERT_UPDATE`: Important alerts

## Template Components

### Header Component

```json
{
  "type": "header",
  "format": "TEXT|IMAGE|VIDEO|DOCUMENT",
  "text": "Header text"
}
```

### Body Component

```json
{
  "type": "body",
  "text": "Hello {{1}}, your order {{2}} has been shipped."
}
```

### Footer Component

```json
{
  "type": "footer",
  "text": "Reply STOP to unsubscribe"
}
```

### Button Component

```json
{
  "type": "button",
  "buttons": [
    {
      "type": "URL",
      "text": "Track Order",
      "url": "https://example.com/track?order={{1}}"
    },
    {
      "type": "QUICK_REPLY",
      "text": "Contact Support"
    }
  ]
}
```

## Sending Template Messages

### Send Template

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "type": "template",
    "template": {
      "name": "appointment_reminder",
      "language": "en_US",
      "components": [
        {
          "type": "body",
          "parameters": [
            {"type": "text", "text": "John"},
            {"type": "text", "text": "January 15, 2023"},
            {"type": "text", "text": "10:00 AM"}
          ]
        }
      ]
    }
  }'
```

### Template Parameters

- `text`: Plain text parameter
- `currency`: Currency amount
- `date_time`: Date and time
- `image`: Image URL
- `document`: Document URL
- `video`: Video URL

## Managing Templates

### List Templates

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/templates
```

### Get Template Details

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/templates/TEMPLATE_NAME
```

### Update Template

```bash
curl -X PUT https://api.whatsapp.com/v1/templates/TEMPLATE_NAME \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "components": [
      {
        "type": "body",
        "text": "Updated template text"
      }
    ]
  }'
```

### Delete Template

```bash
curl -X DELETE https://api.whatsapp.com/v1/templates/TEMPLATE_NAME \
  -H "X-API-KEY: YOUR_API_KEY"
```

## Template Status

### Template Status Values

- `PENDING`: Waiting for approval
- `APPROVED`: Template approved
- `REJECTED`: Template rejected
- `DISABLED`: Template disabled
- `LIMIT_EXCEEDED`: Template limit exceeded

### Check Template Status

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/templates/TEMPLATE_NAME/status
```

## Template Analytics

### Get Template Performance

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/templates/TEMPLATE_NAME/analytics?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "template_name": "appointment_reminder",
  "sent": 500,
  "delivered": 480,
  "read": 450,
  "failed": 20,
  "click_rate": 0.15
}
```

## Error Handling

### Template Not Found

```json
{
  "error": "Template not found",
  "code": 404
}
```

### Template Rejected

```json
{
  "error": "Template rejected",
  "code": 400,
  "reason": "Contains prohibited content"
}
```

### Template Limit Exceeded

```json
{
  "error": "Template limit exceeded",
  "code": 400,
  "limit": 100
}
```