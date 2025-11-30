---
sidebar_position: 4
---

# Best Practices

Follow these best practices to ensure optimal performance and user experience with your WhatsApp API integration.

## API Usage

### Rate Limiting

- Respect rate limits: 100 requests per minute for free tier
- Implement exponential backoff for retries
- Use batch operations when possible
- Monitor your usage with analytics

```javascript
// Example rate limiting implementation
const rateLimit = {
  requests: 0,
  resetTime: Date.now() + 60000,
  
  async waitIfNeeded() {
    if (this.requests >= 100 && Date.now() < this.resetTime) {
      const waitTime = this.resetTime - Date.now();
      await new Promise(resolve => setTimeout(resolve, waitTime));
      this.requests = 0;
      this.resetTime = Date.now() + 60000;
    }
    this.requests++;
  }
};
```

### Error Handling

- Always check HTTP status codes
- Implement retry logic for transient errors
- Log errors for debugging
- Provide meaningful error messages to users

```javascript
async function makeApiRequest(url, options) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    // Implement retry logic here
    throw error;
  }
}
```

## Message Management

### Message Content

- Keep messages concise and relevant
- Use templates for business communications
- Personalize messages when possible
- Avoid spam-like behavior

### Message Timing

- Send messages during business hours
- Respect user preferences and time zones
- Avoid sending messages too frequently
- Use scheduling for non-urgent messages

```javascript
function isBusinessHours() {
  const hour = new Date().getHours();
  return hour >= 9 && hour <= 17; // 9 AM to 5 PM
}

async function sendWithTiming(message) {
  if (!isBusinessHours()) {
    // Schedule for next business day
    return scheduleMessage(message, getNextBusinessDay());
  }
  return sendMessage(message);
}
```

## Session Management

### Session Security

- Store session IDs securely
- Implement session expiration
- Rotate sessions periodically
- Monitor for suspicious activity

```javascript
// Secure session storage
const sessionStore = {
  set(sessionId, sessionData) {
    // Encrypt session data before storing
    const encrypted = encrypt(sessionData);
    secureStorage.set(sessionId, encrypted);
  },
  
  get(sessionId) {
    const encrypted = secureStorage.get(sessionId);
    return encrypted ? decrypt(encrypted) : null;
  }
};
```

### Session Reliability

- Implement auto-reconnection
- Handle session timeouts gracefully
- Monitor session health
- Have fallback mechanisms

```javascript
async function ensureSession() {
  if (!isSessionActive()) {
    try {
      await reconnectSession();
    } catch (error) {
      // Fallback to new session
      await createNewSession();
    }
  }
}
```

## User Experience

### Opt-in and Opt-out

- Always get explicit consent before messaging
- Provide easy opt-out options
- Honor opt-out requests immediately
- Keep records of user preferences

```javascript
async function sendMessageWithConsent(userId, message) {
  const user = await getUser(userId);
  
  if (!user.hasConsented) {
    throw new Error('User has not consented to messages');
  }
  
  if (user.hasOptedOut) {
    throw new Error('User has opted out');
  }
  
  return sendMessage(userId, message);
}
```

### Personalization

- Use user names when appropriate
- Reference previous interactions
- Tailor content to user preferences
- Avoid generic mass messages

```javascript
function personalizeMessage(template, user) {
  return template
    .replace('{{name}}', user.name)
    .replace('{{last_purchase}}', user.lastPurchase)
    .replace('{{preferences}}', user.preferences.join(', '));
}
```

## Performance Optimization

### Caching

- Cache frequently accessed data
- Use appropriate cache expiration
- Implement cache invalidation
- Monitor cache hit rates

```javascript
const cache = new Map();

async function getCachedData(key, fetchFunction) {
  if (cache.has(key)) {
    return cache.get(key);
  }
  
  const data = await fetchFunction();
  cache.set(key, data);
  
  // Set expiration
  setTimeout(() => cache.delete(key), 300000); // 5 minutes
  
  return data;
}
```

### Batch Processing

- Group similar operations
- Use bulk message sending
- Process in parallel when possible
- Monitor batch performance

```javascript
async function sendBulkMessages(messages) {
  const batches = chunk(messages, 50); // Process in batches of 50
  
  for (const batch of batches) {
    await Promise.all(batch.map(msg => sendMessage(msg)));
    await delay(1000); // Delay between batches
  }
}
```

## Security

### API Key Management

- Never expose API keys in client code
- Use environment variables
- Rotate keys regularly
- Monitor key usage

```javascript
// .env file
API_KEY=your_api_key_here

// code
const apiKey = process.env.API_KEY;
```

### Data Protection

- Encrypt sensitive data
- Use HTTPS for all communications
- Validate all input data
- Implement proper authentication

```javascript
function validateInput(input) {
  if (typeof input !== 'string' || input.length > 1000) {
    throw new Error('Invalid input');
  }
  
  // Sanitize input
  return input.replace(/[<>]/g, '');
}
```

## Monitoring and Logging

### Logging

- Log all API requests and responses
- Include relevant context in logs
- Use structured logging formats
- Implement log rotation

```javascript
function logRequest(request, response) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    method: request.method,
    url: request.url,
    status: response.status,
    duration: response.duration
  }));
}
```

### Monitoring

- Set up alerts for critical metrics
- Monitor error rates
- Track performance metrics
- Implement health checks

```javascript
function checkHealth() {
  return Promise.all([
    checkApiStatus(),
    checkDatabaseConnection(),
    checkSessionHealth()
  ]);
}

// Run health checks every minute
setInterval(checkHealth, 60000);
```

## Testing

### Unit Testing

- Test all API interactions
- Mock external dependencies
- Test error scenarios
- Maintain high test coverage

```javascript
// Example test
test('sendMessage should handle API errors', async () => {
  mockFetch.mockRejectedValueOnce(new Error('API Error'));
  
  await expect(sendMessage('123', 'Hello')).rejects.toThrow('API Error');
});
```

### Integration Testing

- Test end-to-end workflows
- Test with real API when possible
- Test error recovery
- Test under load

```javascript
describe('Message Flow', () => {
  test('should send message and receive status update', async () => {
    const messageId = await sendMessage('123', 'Hello');
    const status = await waitForMessageStatus(messageId, 'delivered');
    
    expect(status).toBe('delivered');
  });
});
```

## Deployment

### Environment Configuration

- Use different environments (dev, staging, prod)
- Configure environment-specific settings
- Use configuration management
- Secure sensitive configuration

```javascript
const config = {
  development: {
    apiUrl: 'https://dev-api.whatsapp.com',
    logLevel: 'debug'
  },
  production: {
    apiUrl: 'https://api.whatsapp.com',
    logLevel: 'info'
  }
}[process.env.NODE_ENV || 'development'];
```

### Scaling

- Design for horizontal scaling
- Use load balancing
- Implement caching layers
- Monitor resource usage

```javascript
// Example scaling with worker processes
const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const cpuCount = os.cpus().length;
  
  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }
} else {
  // Worker process
  startServer();
}
```

By following these best practices, you'll create a robust, secure, and user-friendly WhatsApp API integration.