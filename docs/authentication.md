---
sidebar_position: 1
---

# Authentication

All API requests must be authenticated using an API key.

## API Key

Your API key is a unique identifier that authenticates your requests. Keep it secure!

### Getting Your API Key

1. Contact your system administrator
2. Provide your application details
3. Receive your API key via secure channel

### Using Your API Key

Include your API key in the `X-API-KEY` header for all requests:

```bash
curl -H "X-API-KEY: YOUR_API_KEY" https://api.whatsapp.com/v1/status
```

## Security Best Practices

1. **Never expose your API key** in client-side code
2. **Use environment variables** to store your API key
3. **Rotate your API key** periodically
4. **Monitor usage** for unusual activity

## Authentication Errors

### Invalid API Key

```json
{
  "error": "Invalid API key",
  "code": 401
}
```

### Missing API Key

```json
{
  "error": "API key required",
  "code": 400
}
```

### Rate Limit Exceeded

```json
{
  "error": "Rate limit exceeded",
  "code": 429,
  "retry_after": 60
}
```

## Session Authentication

For certain operations, you'll need an active WhatsApp session:

```bash
curl -X POST https://api.whatsapp.com/v1/sessions \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{}'
```

The response will include a session ID that you'll use for subsequent requests.