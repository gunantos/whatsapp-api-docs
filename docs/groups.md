---
sidebar_position: 4
---

# Groups

Manage WhatsApp groups through the API.

## Creating a Group

```bash
curl -X POST https://api.whatsapp.com/v1/groups \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "My Group",
    "participants": ["1234567890", "0987654321"]
  }'
```

Response:
```json
{
  "success": true,
  "group_id": "group_123",
  "invite_link": "https://chat.whatsapp.com/invite/abc123"
}
```

## Group Management

### Add Participants

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/participants \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "action": "add",
    "participants": ["1234567890"]
  }'
```

### Remove Participants

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/participants \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "action": "remove",
    "participants": ["1234567890"]
  }'
```

### Promote to Admin

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/admins \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "action": "promote",
    "participants": ["1234567890"]
  }'
```

## Group Settings

### Update Group Info

```bash
curl -X PUT https://api.whatsapp.com/v1/groups/GROUP_ID \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "name": "New Group Name",
    "description": "Updated description"
  }'
```

### Group Settings

```bash
curl -X PUT https://api.whatsapp.com/v1/groups/GROUP_ID/settings \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "only_admins_can_message": true,
    "only_admins_can_edit_info": false
  }'
```

## Group Messages

### Send Group Message

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "text": "Hello group!"
  }'
```

### Group Mentions

```bash
curl -X POST https://api.whatsapp.com/v1/groups/GROUP_ID/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "text": "Hello @1234567890!",
    "mentions": ["1234567890"]
  }'
```

## Group Events

Receive group events through webhooks:

```json
{
  "event": "group_event",
  "data": {
    "group_id": "group_123",
    "event_type": "participant_added",
    "participant": "1234567890",
    "actor": "0987654321",
    "timestamp": "2023-01-01T12:00:00Z"
  }
}
```

Event types:
- `participant_added`
- `participant_removed`
- `admin_promoted`
- `admin_demoted`
- `group_info_updated`
- `group_settings_updated`

## Error Handling

### Group Not Found

```json
{
  "error": "Group not found",
  "code": 404
}
```

### Not an Admin

```json
{
  "error": "Not a group admin",
  "code": 403
}
```

### Participant Not Found

```json
{
  "error": "Participant not found",
  "code": 404
}
```