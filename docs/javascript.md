---
sidebar_position: 2
---

# JavaScript Examples

This page provides JavaScript examples for common WhatsApp API operations.

## Setup

### Installation

```bash
npm install axios dotenv
```

### Environment Configuration

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

### Basic Setup

```javascript
require('dotenv').config();
const axios = require('axios');

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    'X-API-KEY': process.env.API_KEY,
    'Content-Type': 'application/json'
  }
});
```

## Authentication

### Check API Status

```javascript
async function checkStatus() {
  try {
    const response = await api.get('/status');
    console.log('API Status:', response.data);
    return response.data;
  } catch (error) {
    console.error('Status check failed:', error.response?.data || error.message);
    throw error;
  }
}
```

## Sessions

### Create Session

```javascript
async function createSession() {
  try {
    const response = await api.post('/sessions', {});
    console.log('Session created:', response.data);
    
    // Save QR code to file
    const qrData = response.data.qr.replace(/^data:image\/png;base64,/, '');
    require('fs').writeFileSync('qr.png', qrData, 'base64');
    
    return response.data;
  } catch (error) {
    console.error('Session creation failed:', error.response?.data || error.message);
    throw error;
  }
}
```

### Check Session Status

```javascript
async function getSessionStatus() {
  try {
    const response = await api.get('/sessions/status');
    console.log('Session status:', response.data);
    return response.data;
  } catch (error) {
    console.error('Session status check failed:', error.response?.data || error.message);
    throw error;
  }
}
```

### Logout Session

```javascript
async function logoutSession() {
  try {
    const response = await api.post('/sessions/logout');
    console.log('Session logged out:', response.data);
    return response.data;
  } catch (error) {
    console.error('Session logout failed:', error.response?.data || error.message);
    throw error;
  }
}
```

## Messages

### Send Text Message

```javascript
async function sendTextMessage(to, text) {
  try {
    const response = await api.post('/messages', {
      to,
      text
    });
    console.log('Message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendTextMessage('1234567890', 'Hello from WhatsApp API!');
```

### Send Media Message

```javascript
async function sendMediaMessage(to, type, mediaUrl, caption = '') {
  try {
    const response = await api.post('/messages', {
      to,
      type,
      media_url: mediaUrl,
      caption
    });
    console.log('Media message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Media message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendMediaMessage('1234567890', 'image', 'https://example.com/image.jpg', 'Check this image!');
```

### Send Location Message

```javascript
async function sendLocationMessage(to, latitude, longitude, name = '') {
  try {
    const response = await api.post('/messages', {
      to,
      type: 'location',
      latitude,
      longitude,
      name
    });
    console.log('Location message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Location message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendLocationMessage('1234567890', 37.7749, -122.4194, 'San Francisco');
```

### Send Contact Message

```javascript
async function sendContactMessage(to, contact) {
  try {
    const response = await api.post('/messages', {
      to,
      type: 'contact',
      contact
    });
    console.log('Contact message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Contact message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendContactMessage('1234567890', {
  name: 'John Doe',
  phone: '1234567890',
  email: 'john@example.com',
  organization: 'Example Inc'
});
```

### Check Message Status

```javascript
async function getMessageStatus(messageId) {
  try {
    const response = await api.get(`/messages/${messageId}/status`);
    console.log('Message status:', response.data);
    return response.data;
  } catch (error) {
    console.error('Message status check failed:', error.response?.data || error.message);
    throw error;
  }
}
```

## Groups

### Create Group

```javascript
async function createGroup(name, participants) {
  try {
    const response = await api.post('/groups', {
      name,
      participants
    });
    console.log('Group created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Group creation failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
createGroup('My Group', ['1234567890', '0987654321']);
```

### Add Group Participants

```javascript
async function addGroupParticipants(groupId, participants) {
  try {
    const response = await api.post(`/groups/${groupId}/participants`, {
      action: 'add',
      participants
    });
    console.log('Participants added:', response.data);
    return response.data;
  } catch (error) {
    console.error('Adding participants failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
addGroupParticipants('group_123', ['1234567890']);
```

### Send Group Message

```javascript
async function sendGroupMessage(groupId, text) {
  try {
    const response = await api.post(`/groups/${groupId}/messages`, {
      text
    });
    console.log('Group message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Group message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendGroupMessage('group_123', 'Hello group!');
```

## Business Features

### Get Business Profile

```javascript
async function getBusinessProfile() {
  try {
    const response = await api.get('/business/profile');
    console.log('Business profile:', response.data);
    return response.data;
  } catch (error) {
    console.error('Business profile fetch failed:', error.response?.data || error.message);
    throw error;
  }
}
```

### Update Business Profile

```javascript
async function updateBusinessProfile(profileData) {
  try {
    const response = await api.put('/business/profile', profileData);
    console.log('Business profile updated:', response.data);
    return response.data;
  } catch (error) {
    console.error('Business profile update failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
updateBusinessProfile({
  business_name: 'Updated Business Name',
  email: 'new@business.com',
  description: 'Updated description'
});
```

### Create Message Template

```javascript
async function createTemplate(templateData) {
  try {
    const response = await api.post('/business/templates', templateData);
    console.log('Template created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Template creation failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
createTemplate({
  name: 'welcome_message',
  category: 'ACCOUNT_UPDATE',
  language: 'en_US',
  components: [
    {
      type: 'body',
      text: 'Hello {{1}}, welcome to {{2}}!'
    }
  ]
});
```

### Send Template Message

```javascript
async function sendTemplateMessage(to, templateName, language, parameters = []) {
  try {
    const response = await api.post('/messages', {
      to,
      type: 'template',
      template: {
        name: templateName,
        language,
        components: [
          {
            type: 'body',
            parameters
          }
        ]
      }
    });
    console.log('Template message sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('Template message send failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
sendTemplateMessage('1234567890', 'welcome_message', 'en_US', [
  { type: 'text', text: 'John' },
  { type: 'text', text: 'Our Business' }
]);
```

## Webhooks

### Create Webhook

```javascript
async function createWebhook(url, events) {
  try {
    const response = await api.post('/webhooks', {
      url,
      events
    });
    console.log('Webhook created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Webhook creation failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
createWebhook('https://your-app.com/webhook', ['message', 'message_status']);
```

### List Webhooks

```javascript
async function listWebhooks() {
  try {
    const response = await api.get('/webhooks');
    console.log('Webhooks:', response.data);
    return response.data;
  } catch (error) {
    console.error('Webhook list failed:', error.response?.data || error.message);
    throw error;
  }
}
```

### Delete Webhook

```javascript
async function deleteWebhook(webhookId) {
  try {
    const response = await api.delete(`/webhooks/${webhookId}`);
    console.log('Webhook deleted:', response.data);
    return response.data;
  } catch (error) {
    console.error('Webhook deletion failed:', error.response?.data || error.message);
    throw error;
  }
}
```

## Analytics

### Get Message Analytics

```javascript
async function getMessageAnalytics(startDate, endDate) {
  try {
    const response = await api.get('/analytics/messages', {
      params: { start_date: startDate, end_date: endDate }
    });
    console.log('Message analytics:', response.data);
    return response.data;
  } catch (error) {
    console.error('Message analytics fetch failed:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
getMessageAnalytics('2023-01-01', '2023-01-31');
```

### Get User Analytics

```javascript
async function getUserAnalytics(startDate, endDate) {
  try {
    const response = await api.get('/analytics/users', {
      params: { start_date: startDate, end_date: endDate }
    });
    console.log('User analytics:', response.data);
    return response.data;
  } catch (error) {
    console.error('User analytics fetch failed:', error.response?.data || error.message);
    throw error;
  }
}
```

## Error Handling

### Enhanced Error Handling

```javascript
class WhatsAppAPIError extends Error {
  constructor(message, code, details) {
    super(message);
    this.name = 'WhatsAppAPIError';
    this.code = code;
    this.details = details;
  }
}

async function makeRequest(method, url, data = null) {
  try {
    const config = { method, url };
    if (data) config.data = data;
    
    const response = await api(config);
    return response.data;
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response;
      throw new WhatsAppAPIError(
        data.error || 'API request failed',
        status,
        data
      );
    } else if (error.request) {
      throw new WhatsAppAPIError('Network error', 0, error);
    } else {
      throw new WhatsAppAPIError('Request setup error', 0, error);
    }
  }
}

// Usage with enhanced error handling
async function safeSendMessage(to, text) {
  try {
    return await makeRequest('post', '/messages', { to, text });
  } catch (error) {
    console.error(`Failed to send message: ${error.message}`);
    if (error.code === 429) {
      console.log('Rate limited. Retry after:', error.details.retry_after);
    }
    throw error;
  }
}
```

## Webhook Handler

### Express Webhook Handler

```javascript
const express = require('express');
const crypto = require('crypto');
const app = express();

app.use(express.json());

const WEBHOOK_SECRET = 'your_webhook_secret';

function verifyWebhook(req, res, buf) {
  const signature = req.headers['x-webhook-signature'];
  const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
  const digest = hmac.update(buf).digest('hex');
  
  if (signature !== `sha256=${digest}`) {
    throw new Error('Invalid signature');
  }
}

app.post('/webhook', (req, res) => {
  try {
    verifyWebhook(req, res, JSON.stringify(req.body));
    
    const { event, data } = req.body;
    
    switch (event) {
      case 'message':
        handleMessage(data);
        break;
      case 'message_status':
        handleMessageStatus(data);
        break;
      case 'group_event':
        handleGroupEvent(data);
        break;
    }
    
    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error.message);
    res.status(401).send('Invalid signature');
  }
});

function handleMessage(data) {
  console.log('New message from', data.from);
  // Process the message
}

function handleMessageStatus(data) {
  console.log('Message', data.message_id, 'status:', data.status);
  // Update message status
}

function handleGroupEvent(data) {
  console.log('Group event:', data.event_type);
  // Handle group event
}

app.listen(3000, () => {
  console.log('Webhook server running on port 3000');
});
```

## Complete Example

### WhatsApp Bot Example

```javascript
require('dotenv').config();
const axios = require('axios');

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    'X-API-KEY': process.env.API_KEY,
    'Content-Type': 'application/json'
  }
});

class WhatsAppBot {
  constructor() {
    this.commands = new Map();
    this.setupCommands();
  }
  
  setupCommands() {
    this.commands.set('help', this.showHelp.bind(this));
    this.commands.set('status', this.showStatus.bind(this));
    this.commands.set('echo', this.echo.bind(this));
  }
  
  async handleMessage(message) {
    const { from, text } = message;
    
    if (!text.startsWith('/')) {
      return; // Not a command
    }
    
    const [command, ...args] = text.slice(1).split(' ');
    const handler = this.commands.get(command);
    
    if (handler) {
      try {
        await handler(from, args);
      } catch (error) {
        await this.sendMessage(from, `Error: ${error.message}`);
      }
    } else {
      await this.sendMessage(from, 'Unknown command. Type /help for available commands.');
    }
  }
  
  async sendMessage(to, text) {
    await api.post('/messages', { to, text });
  }
  
  async showHelp(to) {
    const helpText = `
Available commands:
/help - Show this help message
/status - Check bot status
/echo <text> - Echo back the provided text
    `;
    await this.sendMessage(to, helpText.trim());
  }
  
  async showStatus(to) {
    try {
      const status = await api.get('/status');
      await this.sendMessage(to, `Bot is online. API status: ${status.data.status}`);
    } catch (error) {
      await this.sendMessage(to, 'Bot is online but API connection failed');
    }
  }
  
  async echo(to, args) {
    const text = args.join(' ');
    await this.sendMessage(to, text);
  }
}

// Usage
const bot = new WhatsAppBot();

// In your webhook handler:
function handleMessage(data) {
  bot.handleMessage(data);
}
```

This comprehensive JavaScript implementation provides a solid foundation for integrating with the WhatsApp API.