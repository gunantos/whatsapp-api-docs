---
sidebar_position: 3
---

# Analytics

Track and analyze your WhatsApp messaging performance.

## Overview

The analytics API provides insights into your messaging activity, user engagement, and overall performance metrics.

## Message Analytics

### Get Message Statistics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/messages?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "period": {
    "start": "2023-01-01T00:00:00Z",
    "end": "2023-01-31T23:59:59Z"
  },
  "messages": {
    "sent": 1500,
    "delivered": 1450,
    "read": 1200,
    "failed": 50,
    "pending": 0
  },
  "delivery_rate": 0.967,
  "read_rate": 0.8
}
```

### Message Type Breakdown

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/messages/types?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "text": 800,
  "image": 300,
  "video": 200,
  "document": 150,
  "location": 30,
  "contact": 20
}
```

## Conversation Analytics

### Get Conversation Statistics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/conversations?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "conversations_started": 300,
  "conversations_completed": 280,
  "average_response_time": 120,
  "average_conversation_length": 5
}
```

### Conversation Flow

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/conversations/flow?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "flows": [
    {
      "entry_point": "welcome_message",
      "completion_rate": 0.85,
      "drop_off_points": ["product_selection", "payment"]
    }
  ]
}
```

## User Analytics

### Get User Activity

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/users?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "active_users": 1200,
  "new_users": 150,
  "returning_users": 1050,
  "churn_rate": 0.05
}
```

### User Engagement

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/users/engagement?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "messages_per_user": 12.5,
  "response_rate": 0.75,
  "average_session_duration": 300,
  "peak_hours": ["10:00", "15:00", "20:00"]
}
```

## Template Analytics

### Get Template Performance

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/templates?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "templates": [
    {
      "name": "welcome_message",
      "sent": 500,
      "delivered": 480,
      "read": 450,
      "click_rate": 0.15
    },
    {
      "name": "appointment_reminder",
      "sent": 300,
      "delivered": 290,
      "read": 270,
      "click_rate": 0.25
    }
  ]
}
```

## Group Analytics

### Get Group Statistics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/groups?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "total_groups": 50,
  "active_groups": 45,
  "messages_sent": 2000,
  "member_growth": 150,
  "average_group_size": 25
}
```

### Group Activity

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/analytics/groups/activity?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "most_active_groups": [
    {"group_id": "group_123", "messages": 500},
    {"group_id": "group_456", "messages": 350}
  ],
  "member_participation": 0.65
}
```

## Real-time Analytics

### Get Current Metrics

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/analytics/realtime
```

Response:
```json
{
  "timestamp": "2023-01-01T12:00:00Z",
  "active_sessions": 150,
  "messages_in_queue": 25,
  "current_throughput": 50,
  "system_load": 0.75
}
```

## Export Analytics

### Export Data

```bash
curl -X POST https://api.whatsapp.com/v1/analytics/export \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "start_date": "2023-01-01",
    "end_date": "2023-01-31",
    "format": "csv",
    "metrics": ["messages", "conversations", "users"]
  }'
```

Response:
```json
{
  "export_id": "export_123",
  "status": "processing",
  "download_url": null
}
```

### Check Export Status

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/analytics/export/EXPORT_ID
```

## Error Handling

### Invalid Date Range

```json
{
  "error": "Invalid date range",
  "code": 400,
  "message": "End date must be after start date"
}
```

### Analytics Not Available

```json
{
  "error": "Analytics not available",
  "code": 404,
  "message": "No data found for the specified period"
}
```

### Export Failed

```json
{
  "error": "Export failed",
  "code": 500,
  "export_id": "export_123"
}
```