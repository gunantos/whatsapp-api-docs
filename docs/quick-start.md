---
sidebar_position: 3
---

# Quick Start

This guide will help you send your first WhatsApp message in just a few minutes.

## Step 1: Get Your API Key

If you haven't already, get your API key from your administrator.

## Step 2: Create a Session

Before sending messages, you need to create a WhatsApp session:

```bash
curl -X POST https://api.whatsapp.com/v1/sessions \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{}'
```

You'll receive a QR code. Scan it with your WhatsApp app to connect.

## Step 3: Send Your First Message

Once your session is active, send a text message:

```bash
curl -X POST https://api.whatsapp.com/v1/messages \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "to": "1234567890",
    "text": "Hello from WhatsApp API!"
  }'
```

## Step 4: Check the Response

Successful response:
```json
{
  "success": true,
  "message_id": "wamid.HBgLMTIzNDU2Nzg5MA==",
  "status": "sent"
}
```

## Code Examples

### JavaScript

```javascript
const axios = require('axios');

const sendMessage = async () => {
  try {
    const response = await axios.post(
      'https://api.whatsapp.com/v1/messages',
      {
        to: '1234567890',
        text: 'Hello from WhatsApp API!'
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY': 'YOUR_API_KEY'
        }
      }
    );
    
    console.log('Message sent:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
};

sendMessage();
```

### Python

```python
import requests

def send_message():
    url = 'https://api.whatsapp.com/v1/messages'
    headers = {
        'Content-Type': 'application/json',
        'X-API-KEY': 'YOUR_API_KEY'
    }
    data = {
        'to': '1234567890',
        'text': 'Hello from WhatsApp API!'
    }
    
    try:
        response = requests.post(url, json=data, headers=headers)
        print('Message sent:', response.json())
    except Exception as e:
        print('Error:', str(e))

send_message()
```

### PHP

```php
<?php
require_once 'vendor/autoload.php';

$client = new GuzzleHttp\Client();

try {
    $response = $client->post('https://api.whatsapp.com/v1/messages', [
        'headers' => [
            'Content-Type' => 'application/json',
            'X-API-KEY' => 'YOUR_API_KEY'
        ],
        'json' => [
            'to' => '1234567890',
            'text' => 'Hello from WhatsApp API!'
        ]
    ]);
    
    echo 'Message sent: ' . $response->getBody();
} catch (Exception $e) {
    echo 'Error: ' . $e->getMessage();
}
?>
```

## What's Next?

Congratulations! You've sent your first message. Now you can:

- Learn about [Authentication](./authentication)
- Explore [Message Types](./messages)
- Set up [Webhooks](./webhooks)
- Check out [Examples](./javascript) for more complex use cases