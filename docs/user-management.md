---
sidebar_position: 1
---

# User Management

Manage users and their permissions for your WhatsApp API integration.

## Creating Users

### Add New User

```bash
curl -X POST https://api.whatsapp.com/v1/users \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "permissions": ["send_messages", "view_analytics"]
  }'
```

Response:
```json
{
  "success": true,
  "user_id": "user_123",
  "api_key": "wa-api-new-user-key-123"
}
```

## User Roles

### Available Roles

- `admin`: Full access to all features
- `manager`: Can manage users and view analytics
- `user`: Can send messages and view basic reports
- `viewer`: Read-only access

### Role Permissions

| Role | Send Messages | Manage Users | View Analytics | Manage Groups |
|------|---------------|--------------|----------------|---------------|
| admin | ✓ | ✓ | ✓ | ✓ |
| manager | ✓ | ✓ | ✓ | ✓ |
| user | ✓ | ✗ | ✓ | ✗ |
| viewer | ✗ | ✗ | ✓ | ✗ |

## Managing Users

### Update User

```bash
curl -X PUT https://api.whatsapp.com/v1/users/USER_ID \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "role": "manager",
    "permissions": ["send_messages", "view_analytics", "manage_users"]
  }'
```

### Deactivate User

```bash
curl -X PUT https://api.whatsapp.com/v1/users/USER_ID/deactivate \
  -H "X-API-KEY: YOUR_API_KEY"
```

### Delete User

```bash
curl -X DELETE https://api.whatsapp.com/v1/users/USER_ID \
  -H "X-API-KEY: YOUR_API_KEY"
```

## User Sessions

### Get User Sessions

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  https://api.whatsapp.com/v1/users/USER_ID/sessions
```

### Revoke User Session

```bash
curl -X DELETE https://api.whatsapp.com/v1/users/USER_ID/sessions/SESSION_ID \
  -H "X-API-KEY: YOUR_API_KEY"
```

## User Analytics

### Get User Activity

```bash
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.whatsapp.com/v1/users/USER_ID/analytics?start_date=2023-01-01&end_date=2023-01-31"
```

Response:
```json
{
  "user_id": "user_123",
  "messages_sent": 450,
  "messages_received": 320,
  "groups_created": 5,
  "active_sessions": 2,
  "last_active": "2023-01-31T15:30:00Z"
}
```

## Error Handling

### User Not Found

```json
{
  "error": "User not found",
  "code": 404
}
```

### Insufficient Permissions

```json
{
  "error": "Insufficient permissions",
  "code": 403
}
```

### User Already Exists

```json
{
  "error": "User with this email already exists",
  "code": 409
}
```