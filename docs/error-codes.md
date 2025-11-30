---
sidebar_position: 2
---

# Error Codes

This page lists all possible error codes returned by the WhatsApp API and their meanings.

## HTTP Status Codes

### 2xx Success

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 202 | Accepted | Request accepted for processing |
| 204 | No Content | Request successful, no content returned |

### 4xx Client Errors

| Code | Meaning | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Invalid or missing API key |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource conflict |
| 422 | Unprocessable Entity | Validation error |
| 429 | Too Many Requests | Rate limit exceeded |

### 5xx Server Errors

| Code | Meaning | Description |
|------|---------|-------------|
| 500 | Internal Server Error | Server error |
| 502 | Bad Gateway | Invalid response from upstream server |
| 503 | Service Unavailable | Service temporarily unavailable |
| 504 | Gateway Timeout | Server timeout |

## API Error Codes

### Authentication Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 1001 | 401 | Invalid API key | The provided API key is invalid |
| 1002 | 401 | API key expired | The API key has expired |
| 1003 | 401 | API key revoked | The API key has been revoked |
| 1004 | 400 | API key required | API key is missing from request |
| 1005 | 401 | Invalid API key format | API key format is incorrect |

### Session Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 2001 | 404 | Session not found | No active session found |
| 2002 | 400 | QR code expired | QR code has expired |
| 2003 | 500 | Connection failed | Failed to connect to WhatsApp |
| 2004 | 400 | Session already exists | A session is already active |
| 2005 | 500 | Session corrupted | Session data is corrupted |
| 2006 | 403 | Session limit exceeded | Maximum sessions reached |

### Message Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 3001 | 400 | Invalid recipient | Recipient phone number is invalid |
| 3002 | 400 | Message too long | Message exceeds maximum length |
| 3003 | 400 | Invalid message type | Message type is not supported |
| 3004 | 400 | Media upload failed | Failed to upload media file |
| 3005 | 400 | Media too large | Media file exceeds size limit |
| 3006 | 400 | Invalid media URL | Media URL is invalid or inaccessible |
| 3007 | 404 | Message not found | Message ID does not exist |
| 3008 | 400 | Message content required | Message content is missing |
| 3009 | 400 | Invalid message format | Message format is incorrect |
| 3010 | 403 | Recipient blocked | You have been blocked by recipient |

### Group Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 4001 | 404 | Group not found | Group ID does not exist |
| 4002 | 403 | Not a group admin | Admin privileges required |
| 4003 | 400 | Invalid group name | Group name is invalid |
| 4004 | 400 | Group limit exceeded | Maximum groups reached |
| 4005 | 404 | Participant not found | Participant not in group |
| 4006 | 400 | Already in group | Participant already in group |
| 4007 | 403 | Cannot remove admin | Cannot remove group admin |
| 4008 | 400 | Group full | Group has reached maximum members |

### Business Feature Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 5001 | 403 | Business account required | Business account needed |
| 5002 | 400 | Template not approved | Template is not approved |
| 5003 | 400 | Template rejected | Template was rejected |
| 5004 | 400 | Template limit exceeded | Maximum templates reached |
| 5005 | 400 | Invalid template | Template format is invalid |
| 5006 | 400 | Catalog limit exceeded | Maximum catalog items reached |
| 5007 | 400 | Invalid catalog item | Catalog item is invalid |
| 5008 | 403 | Business verification failed | Business verification required |

### Webhook Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 6001 | 400 | Webhook verification failed | Webhook URL verification failed |
| 6002 | 400 | Invalid webhook URL | Webhook URL is invalid |
| 6003 | 400 | Webhook secret required | Webhook secret is missing |
| 6004 | 400 | Too many webhooks | Maximum webhooks reached |
| 6005 | 400 | Webhook not found | Webhook ID does not exist |
| 6006 | 400 | Invalid webhook events | Invalid event types specified |

### User Management Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 7001 | 400 | Invalid user data | User data is invalid |
| 7002 | 409 | User already exists | User with this email already exists |
| 7003 | 404 | User not found | User ID does not exist |
| 7004 | 403 | Insufficient permissions | Not enough permissions |
| 7005 | 400 | User limit exceeded | Maximum users reached |
| 7006 | 400 | Invalid role | User role is invalid |

### Analytics Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 8001 | 400 | Invalid date range | Date range is invalid |
| 8002 | 404 | Analytics not available | No data for specified period |
| 8003 | 400 | Export failed | Analytics export failed |
| 8004 | 404 | Export not found | Export ID does not exist |
| 8005 | 400 | Invalid metrics | Invalid analytics metrics |

### Rate Limiting Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 9001 | 429 | Rate limit exceeded | Too many requests |
| 9002 | 429 | Daily limit exceeded | Daily request limit reached |
| 9003 | 429 | Monthly limit exceeded | Monthly request limit reached |
| 9004 | 429 | Message limit exceeded | Message sending limit reached |
| 9005 | 429 | Group limit exceeded | Group operations limit reached |

### General Errors

| Code | HTTP Status | Error Message | Description |
|------|-------------|---------------|-------------|
| 0001 | 500 | Internal server error | Unexpected server error |
| 0002 | 503 | Service unavailable | Service temporarily unavailable |
| 0003 | 504 | Gateway timeout | Request timeout |
| 0004 | 400 | Invalid request format | Request format is invalid |
| 0005 | 400 | Missing required parameter | Required parameter is missing |
| 0006 | 400 | Invalid parameter value | Parameter value is invalid |
| 0007 | 413 | Payload too large | Request payload exceeds size limit |
| 0008 | 415 | Unsupported media type | Content type is not supported |
| 0009 | 500 | Database error | Database operation failed |
| 0010 | 500 | Configuration error | Server configuration error |

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "code": 1001,
  "details": {
    // Additional error details
  }
}
```

### Example Error Responses

#### Invalid API Key
```json
{
  "success": false,
  "error": "Invalid API key",
  "code": 1001
}
```

#### Rate Limit Exceeded
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "code": 9001,
  "details": {
    "retry_after": 60,
    "limit": 100,
    "window": "minute"
  }
}
```

#### Validation Error
```json
{
  "success": false,
  "error": "Invalid request parameters",
  "code": 400,
  "details": {
    "errors": [
      {
        "field": "phone",
        "message": "Phone number is required"
      },
      {
        "field": "message",
        "message": "Message cannot be empty"
      }
    ]
  }
}
```

## Handling Errors

### Retry Logic

For retryable errors (like rate limits or temporary failures), implement exponential backoff:

```javascript
async function makeRequest(url, options, retries = 3) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const error = await response.json();
      
      // Retry on rate limit or server errors
      if ((response.status === 429 || response.status >= 500) && retries > 0) {
        const delay = Math.pow(2, 4 - retries) * 1000; // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay));
        return makeRequest(url, options, retries - 1);
      }
      
      throw error;
    }
    return await response.json();
  } catch (error) {
    if (retries > 0) {
      const delay = Math.pow(2, 4 - retries) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
      return makeRequest(url, options, retries - 1);
    }
    throw error;
  }
}
```

### Error Categories

1. **Retryable Errors** (429, 5xx): Temporary issues that might resolve on retry
2. **Client Errors** (4xx except 429): Issues with your request that need fixing
3. **Fatal Errors** (Account suspended, API key revoked): Require manual intervention

### Best Practices

1. Always check the `success` field in responses
2. Handle different error codes appropriately
3. Log errors for debugging
4. Implement user-friendly error messages
5. Use retry logic for temporary failures
6. Monitor error rates and alert on anomalies

## Error Prevention

To prevent common errors:

1. **Validate input** before sending requests
2. **Check rate limits** before making requests
3. **Use proper authentication** headers
4. **Handle sessions** properly (create, maintain, restart)
5. **Follow API guidelines** for message formatting
6. **Implement proper error handling** in your code
7. **Test thoroughly** before production deployment