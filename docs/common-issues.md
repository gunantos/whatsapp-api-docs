---
sidebar_position: 1
---

# Common Issues

This page covers common issues you might encounter while using the WhatsApp API and their solutions.

## Authentication Issues

### Invalid API Key

**Symptoms:**
```json
{
  "error": "Invalid API key",
  "code": 401
}
```

**Causes:**
- API key is incorrect or has been revoked
- API key is expired
- API key is not properly formatted

**Solutions:**
1. Verify your API key with your administrator
2. Check if the API key has expired
3. Ensure you're including the API key in the `X-API-KEY` header
4. Make sure there are no extra spaces in the API key

### Missing API Key

**Symptoms:**
```json
{
  "error": "API key is required",
  "code": 400
}
```

**Causes:**
- Forgot to include the API key in the request
- API key header is misspelled

**Solutions:**
1. Always include the `X-API-KEY` header in your requests
2. Double-check the header name spelling

## Session Issues

### Session Not Found

**Symptoms:**
```json
{
  "error": "Session not found",
  "code": 404
}
```

**Causes:**
- Session was never created
- Session was deleted
- Session ID is incorrect

**Solutions:**
1. Create a new session using `/sessions` endpoint
2. Verify the session ID is correct
3. Check if the session was accidentally deleted

### QR Code Expired

**Symptoms:**
```json
{
  "error": "QR code expired",
  "code": 400
}
```

**Causes:**
- QR code wasn't scanned within the time limit (usually 20 seconds)
- Network issues prevented timely scanning

**Solutions:**
1. Create a new session to get a fresh QR code
2. Ensure you have a stable internet connection
3. Scan the QR code immediately after receiving it

### Connection Failed

**Symptoms:**
```json
{
  "error": "Connection failed",
  "code": 500
}
```

**Causes:**
- WhatsApp servers are down
- Network connectivity issues
- Session corrupted

**Solutions:**
1. Check WhatsApp server status
2. Verify your internet connection
3. Try restarting the session
4. Create a new session if the problem persists

## Message Issues

### Invalid Recipient

**Symptoms:**
```json
{
  "error": "Invalid recipient",
  "code": 400
}
```

**Causes:**
- Phone number format is incorrect
- Recipient doesn't have WhatsApp
- Recipient blocked your number

**Solutions:**
1. Use the international format without `+` or `00` (e.g., `1234567890`)
2. Verify the recipient has WhatsApp installed
3. Check if you've been blocked by the recipient

### Message Too Long

**Symptoms:**
```json
{
  "error": "Message too long",
  "code": 400,
  "max_length": 4096
}
```

**Causes:**
- Text message exceeds the maximum length limit

**Solutions:**
1. Split long messages into multiple parts
2. Use media messages for large content
3. Keep text messages under 4096 characters

### Media Upload Failed

**Symptoms:**
```json
{
  "error": "Media upload failed",
  "code": 500
}
```

**Causes:**
- Media file is too large
- Unsupported media format
- Invalid media URL
- Network issues during upload

**Solutions:**
1. Check media file size limits (images: 5MB, videos: 16MB, documents: 100MB)
2. Use supported formats (JPEG, PNG, MP4, PDF, etc.)
3. Ensure media URL is accessible and valid
4. Check your internet connection

## Group Issues

### Group Not Found

**Symptoms:**
```json
{
  "error": "Group not found",
  "code": 404
}
```

**Causes:**
- Group ID is incorrect
- Group was deleted
- You're no longer a member of the group

**Solutions:**
1. Verify the group ID is correct
2. Check if you're still a member of the group
3. Get a fresh group ID from the group info

### Not a Group Admin

**Symptoms:**
```json
{
  "error": "Not a group admin",
  "code": 403
}
```

**Causes:**
- Trying to perform admin actions without admin privileges
- Admin rights were revoked

**Solutions:**
1. Only perform admin actions if you're a group admin
2. Ask a group admin to perform the action
3. Get admin rights if needed

### Participant Not Found

**Symptoms:**
```json
{
  "error": "Participant not found",
  "code": 404
}
```

**Causes:**
- Phone number is incorrect
- Participant doesn't have WhatsApp
- Participant is not in your contacts

**Solutions:**
1. Verify the phone number format
2. Ensure the participant has WhatsApp
3. Add the participant to your contacts first

## Business Features Issues

### Business Account Required

**Symptoms:**
```json
{
  "error": "Business account required",
  "code": 403
}
```

**Causes:**
- Trying to use business features without a business account
- Business account verification failed

**Solutions:**
1. Upgrade to a WhatsApp Business account
2. Complete business verification process
3. Contact support for business account setup

### Template Not Approved

**Symptoms:**
```json
{
  "error": "Template not approved",
  "code": 400,
  "template_status": "pending"
}
```

**Causes:**
- Template is still under review
- Template was rejected
- Template contains prohibited content

**Solutions:**
1. Wait for template approval (usually 24-48 hours)
2. Check template rejection reasons and fix them
3. Ensure template content complies with WhatsApp policies

### Catalog Limit Exceeded

**Symptoms:**
```json
{
  "error": "Catalog limit exceeded",
  "code": 400,
  "limit": 1000
}
```

**Causes:**
- Exceeded the maximum number of catalog items

**Solutions:**
1. Remove unused catalog items
2. Upgrade to a higher tier if available
3. Contact support for limit increases

## Webhook Issues

### Webhook Verification Failed

**Symptoms:**
```json
{
  "error": "Webhook verification failed",
  "code": 400
}
```

**Causes:**
- Webhook URL is not accessible
- SSL certificate issues
- Webhook secret is incorrect

**Solutions:**
1. Ensure your webhook URL is publicly accessible
2. Use a valid SSL certificate
3. Verify the webhook secret matches

### Too Many Webhooks

**Symptoms:**
```json
{
  "error": "Maximum webhooks reached",
  "code": 400,
  "limit": 5
}
```

**Causes:**
- Exceeded the maximum number of webhooks per account

**Solutions:**
1. Delete unused webhooks
2. Combine multiple webhooks into one
3. Contact support for limit increases

## Rate Limiting Issues

### Rate Limit Exceeded

**Symptoms:**
```json
{
  "error": "Rate limit exceeded",
  "code": 429,
  "retry_after": 60
}
```

**Causes:**
- Sending too many requests in a short time
- Exceeding API usage limits

**Solutions:**
1. Wait for the specified time (`retry_after`)
2. Implement rate limiting in your application
3. Use batch operations to reduce request count
4. Upgrade to a higher tier if needed

## Network Issues

### Connection Timeout

**Symptoms:**
- Requests take too long to complete
- Timeout errors

**Causes:**
- Slow internet connection
- Server overload
- Network congestion

**Solutions:**
1. Check your internet connection
2. Implement retry logic with exponential backoff
3. Use a CDN or proxy if needed
4. Contact support if the issue persists

### SSL Certificate Errors

**Symptoms:**
- SSL handshake failed
- Certificate verification errors

**Causes:**
- Expired SSL certificate
- Self-signed certificates
- Certificate chain issues

**Solutions:**
1. Use a valid SSL certificate from a trusted CA
2. Ensure certificate is not expired
3. Check certificate chain configuration
4. Update your SSL/TLS libraries

## Debugging Tips

### Enable Debug Logging

```javascript
// JavaScript example with axios
const axios = require('axios');

axios.interceptors.request.use(request => {
  console.log('Starting Request', request);
  return request;
});

axios.interceptors.response.use(response => {
  console.log('Response:', response);
  return response;
});
```

### Use HTTP Status Codes

Always check HTTP status codes in your responses:
- `2xx`: Success
- `4xx`: Client error (your fault)
- `5xx`: Server error (our fault)

### Check Response Headers

Look for useful headers in the response:
- `X-RateLimit-Limit`: Your rate limit
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: When the limit resets

### Test with Different Tools

Try the same request with:
- cURL
- Postman
- Different programming languages
This helps isolate whether the issue is with your code or the API.

### Check Server Status

Before assuming it's your fault, check:
- API status page
- WhatsApp server status
- Network connectivity

## When to Contact Support

Contact support when:
1. You've tried all the solutions above
2. The issue persists for more than 24 hours
3. You're seeing 5xx server errors
4. You need help with account-specific issues

When contacting support, provide:
- Your API key (first 4 characters only)
- The exact request you're making
- The full response you received
- Steps you've already tried to fix it