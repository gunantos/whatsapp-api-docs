---
sidebar_position: 3
---

# Frequently Asked Questions (FAQ)

Find answers to common questions about the WhatsApp API.

## General Questions

### What is the WhatsApp API?

The WhatsApp API is a service that allows businesses and developers to integrate WhatsApp messaging capabilities into their applications. It enables sending and receiving messages, managing groups, and accessing business features programmatically.

### Who can use the WhatsApp API?

The WhatsApp API is available for:
- Businesses of all sizes
- Developers building messaging applications
- Agencies managing multiple WhatsApp accounts
- Enterprises needing large-scale messaging solutions

### What are the pricing plans?

We offer several pricing tiers:
- **Free Tier**: 100 messages/day, basic features
- **Professional**: $10/month, 1000 messages/day, advanced features
- **Business**: $50/month, 5000 messages/day, priority support
- **Enterprise**: Custom pricing, unlimited messages, dedicated support

### Is there a free trial?

Yes, we offer a 14-day free trial with full access to all Professional tier features. No credit card required.

## Technical Questions

### What programming languages are supported?

The API is language-agnostic and works with any programming language that can make HTTP requests. We provide official examples for:
- JavaScript/Node.js
- Python
- PHP
- cURL
- And many more community-supported languages

### How do I get my API key?

1. Sign up for an account on our website
2. Verify your email address
3. Go to the API Keys section in your dashboard
4. Generate a new API key
5. Store it securely (never share it publicly)

### What's the base URL for the API?

The base URL for all API requests is:
```
https://api.whatsapp.com/v1
```

### How do I authenticate requests?

Include your API key in the `X-API-KEY` header:
```bash
curl -H "X-API-KEY: your_api_key" https://api.whatsapp.com/v1/status
```

### What are the rate limits?

Rate limits depend on your plan:
- Free: 100 requests/minute
- Professional: 1000 requests/minute
- Business: 5000 requests/minute
- Enterprise: Custom limits

### How do I handle rate limits?

When you hit a rate limit, you'll receive a 429 status code with a `retry_after` header. Wait for the specified time before making another request.

## Session Management

### What is a WhatsApp session?

A session represents an active connection between the API and your WhatsApp account. You need a session to send and receive messages.

### How do I create a session?

Send a POST request to `/sessions`:
```bash
curl -X POST https://api.whatsapp.com/v1/sessions \
  -H "X-API-KEY: your_api_key" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### How long does a session last?

Sessions typically last until you explicitly log out or the session is invalidated. However, we recommend restarting sessions every 24 hours for optimal performance.

### What happens when my session expires?

When a session expires, you'll need to create a new one. The API will return a "Session not found" error.

### Can I have multiple sessions?

Yes, depending on your plan:
- Free: 1 session
- Professional: 3 sessions
- Business: 10 sessions
- Enterprise: Unlimited sessions

## Messaging

### What types of messages can I send?

You can send:
- Text messages
- Images, videos, audio, documents
- Location messages
- Contact cards
- Interactive messages (buttons, lists)
- Template messages (for business accounts)

### Is there a message size limit?

Yes:
- Text: 4096 characters
- Images: 5MB
- Videos: 16MB
- Audio: 16MB
- Documents: 100MB

### How do I send a message to multiple recipients?

You can either:
1. Send individual messages to each recipient
2. Create a group and send one message to the group
3. Use the bulk messaging endpoint (available on Business and Enterprise plans)

### Can I schedule messages?

Yes, you can schedule messages using the `schedule_at` parameter:
```json
{
  "to": "1234567890",
  "text": "Scheduled message",
  "schedule_at": "2023-12-25T10:00:00Z"
}
```

### How do I know if a message was delivered?

You can:
1. Check the message status using the `/messages/{id}/status` endpoint
2. Set up webhooks to receive real-time status updates
3. Use the delivery reports in your dashboard

## Groups

### How do I create a group?

Send a POST request to `/groups