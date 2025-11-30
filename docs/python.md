---
sidebar_position: 3
---

# Python Examples

This page provides Python examples for common WhatsApp API operations.

## Setup

### Installation

```bash
pip install requests python-dotenv
```

### Environment Configuration

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

### Basic Setup

```python
import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv('API_KEY')
BASE_URL = os.getenv('BASE_URL')

headers = {
    'X-API-KEY': API_KEY,
    'Content-Type': 'application/json'
}
```

## Authentication

### Check API Status

```python
def check_status():
    try:
        response = requests.get(f"{BASE_URL}/status", headers=headers)
        response.raise_for_status()
        print("API Status:", response.json())
        return response.json()
    except Exception as e:
        print(f"Status check failed: {str(e)}")
        raise
```

## Sessions

### Create Session

```python
def create_session():
    try:
        response = requests.post(f"{BASE_URL}/sessions", headers=headers, json={})
        response.raise_for_status()
        data = response.json()
        print("Session created:", data)
        
        # Save QR code to file
        import base64
        qr_data = data['qr'].split(',')[1]
        with open('qr.png', 'wb') as f:
            f.write(base64.b64decode(qr_data))
        
        return data
    except Exception as e:
        print(f"Session creation failed: {str(e)}")
        raise
```

### Check Session Status

```python
def get_session_status():
    try:
        response = requests.get(f"{BASE_URL}/sessions/status", headers=headers)
        response.raise_for_status()
        print("Session status:", response.json())
        return response.json()
    except Exception as e:
        print(f"Session status check failed: {str(e)}")
        raise
```

### Logout Session

```python
def logout_session():
    try:
        response = requests.post(f"{BASE_URL}/sessions/logout", headers=headers)
        response.raise_for_status()
        print("Session logged out:", response.json())
        return response.json()
    except Exception as e:
        print(f"Session logout failed: {str(e)}")
        raise
```

## Messages

### Send Text Message

```python
def send_text_message(to, text):
    try:
        data = {
            'to': to,
            'text': text
        }
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Message send failed: {str(e)}")
        raise

# Usage
send_text_message('1234567890', 'Hello from WhatsApp API!')
```

### Send Media Message

```python
def send_media_message(to, media_type, media_url, caption=''):
    try:
        data = {
            'to': to,
            'type': media_type,
            'media_url': media_url,
            'caption': caption
        }
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Media message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Media message send failed: {str(e)}")
        raise

# Usage
send_media_message('1234567890', 'image', 'https://example.com/image.jpg', 'Check this image!')
```

### Send Location Message

```python
def send_location_message(to, latitude, longitude, name=''):
    try:
        data = {
            'to': to,
            'type': 'location',
            'latitude': latitude,
            'longitude': longitude,
            'name': name
        }
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Location message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Location message send failed: {str(e)}")
        raise

# Usage
send_location_message('1234567890', 37.7749, -122.4194, 'San Francisco')
```

### Send Contact Message

```python
def send_contact_message(to, contact):
    try:
        data = {
            'to': to,
            'type': 'contact',
            'contact': contact
        }
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Contact message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Contact message send failed: {str(e)}")
        raise

# Usage
send_contact_message('1234567890', {
    'name': 'John Doe',
    'phone': '1234567890',
    'email': 'john@example.com',
    'organization': 'Example Inc'
})
```

### Check Message Status

```python
def get_message_status(message_id):
    try:
        response = requests.get(f"{BASE_URL}/messages/{message_id}/status", headers=headers)
        response.raise_for_status()
        print("Message status:", response.json())
        return response.json()
    except Exception as e:
        print(f"Message status check failed: {str(e)}")
        raise
```

## Groups

### Create Group

```python
def create_group(name, participants):
    try:
        data = {
            'name': name,
            'participants': participants
        }
        response = requests.post(f"{BASE_URL}/groups", headers=headers, json=data)
        response.raise_for_status()
        print("Group created:", response.json())
        return response.json()
    except Exception as e:
        print(f"Group creation failed: {str(e)}")
        raise

# Usage
create_group('My Group', ['1234567890', '0987654321'])
```

### Add Group Participants

```python
def add_group_participants(group_id, participants):
    try:
        data = {
            'action': 'add',
            'participants': participants
        }
        response = requests.post(f"{BASE_URL}/groups/{group_id}/participants", headers=headers, json=data)
        response.raise_for_status()
        print("Participants added:", response.json())
        return response.json()
    except Exception as e:
        print(f"Adding participants failed: {str(e)}")
        raise

# Usage
add_group_participants('group_123', ['1234567890'])
```

### Send Group Message

```python
def send_group_message(group_id, text):
    try:
        data = {
            'text': text
        }
        response = requests.post(f"{BASE_URL}/groups/{group_id}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Group message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Group message send failed: {str(e)}")
        raise

# Usage
send_group_message('group_123', 'Hello group!')
```

## Business Features

### Get Business Profile

```python
def get_business_profile():
    try:
        response = requests.get(f"{BASE_URL}/business/profile", headers=headers)
        response.raise_for_status()
        print("Business profile:", response.json())
        return response.json()
    except Exception as e:
        print(f"Business profile fetch failed: {str(e)}")
        raise
```

### Update Business Profile

```python
def update_business_profile(profile_data):
    try:
        response = requests.put(f"{BASE_URL}/business/profile", headers=headers, json=profile_data)
        response.raise_for_status()
        print("Business profile updated:", response.json())
        return response.json()
    except Exception as e:
        print(f"Business profile update failed: {str(e)}")
        raise

# Usage
update_business_profile({
    'business_name': 'Updated Business Name',
    'email': 'new@business.com',
    'description': 'Updated description'
})
```

### Create Message Template

```python
def create_template(template_data):
    try:
        response = requests.post(f"{BASE_URL}/business/templates", headers=headers, json=template_data)
        response.raise_for_status()
        print("Template created:", response.json())
        return response.json()
    except Exception as e:
        print(f"Template creation failed: {str(e)}")
        raise

# Usage
create_template({
    'name': 'welcome_message',
    'category': 'ACCOUNT_UPDATE',
    'language': 'en_US',
    'components': [
        {
            'type': 'body',
            'text': 'Hello {{1}}, welcome to {{2}}!'
        }
    ]
})
```

### Send Template Message

```python
def send_template_message(to, template_name, language, parameters=None):
    try:
        data = {
            'to': to,
            'type': 'template',
            'template': {
                'name': template_name,
                'language': language,
                'components': [
                    {
                        'type': 'body',
                        'parameters': parameters or []
                    }
                ]
            }
        }
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        print("Template message sent:", response.json())
        return response.json()
    except Exception as e:
        print(f"Template message send failed: {str(e)}")
        raise

# Usage
send_template_message('1234567890', 'welcome_message', 'en_US', [
    {'type': 'text', 'text': 'John'},
    {'type': 'text', 'text': 'Our Business'}
])
```

## Webhooks

### Create Webhook

```python
def create_webhook(url, events):
    try:
        data = {
            'url': url,
            'events': events
        }
        response = requests.post(f"{BASE_URL}/webhooks", headers=headers, json=data)
        response.raise_for_status()
        print("Webhook created:", response.json())
        return response.json()
    except Exception as e:
        print(f"Webhook creation failed: {str(e)}")
        raise

# Usage
create_webhook('https://your-app.com/webhook', ['message', 'message_status'])
```

### List Webhooks

```python
def list_webhooks():
    try:
        response = requests.get(f"{BASE_URL}/webhooks", headers=headers)
        response.raise_for_status()
        print("Webhooks:", response.json())
        return response.json()
    except Exception as e:
        print(f"Webhook list failed: {str(e)}")
        raise
```

### Delete Webhook

```python
def delete_webhook(webhook_id):
    try:
        response = requests.delete(f"{BASE_URL}/webhooks/{webhook_id}", headers=headers)
        response.raise_for_status()
        print("Webhook deleted:", response.json())
        return response.json()
    except Exception as e:
        print(f"Webhook deletion failed: {str(e)}")
        raise
```

## Analytics

### Get Message Analytics

```python
def get_message_analytics(start_date, end_date):
    try:
        params = {
            'start_date': start_date,
            'end_date': end_date
        }
        response = requests.get(f"{BASE_URL}/analytics/messages", headers=headers, params=params)
        response.raise_for_status()
        print("Message analytics:", response.json())
        return response.json()
    except Exception as e:
        print(f"Message analytics fetch failed: {str(e)}")
        raise

# Usage
get_message_analytics('2023-01-01', '2023-01-31')
```

### Get User Analytics

```python
def get_user_analytics(start_date, end_date):
    try:
        params = {
            'start_date': start_date,
            'end_date': end_date
        }
        response = requests.get(f"{BASE_URL}/analytics/users", headers=headers, params=params)
        response.raise_for_status()
        print("User analytics:", response.json())
        return response.json()
    except Exception as e:
        print(f"User analytics fetch failed: {str(e)}")
        raise
```

## Error Handling

### Enhanced Error Handling

```python
class WhatsAppAPIError(Exception):
    def __init__(self, message, code=None, details=None):
        super().__init__(message)
        self.code = code
        self.details = details

def make_request(method, endpoint, data=None, params=None):
    try:
        url = f"{BASE_URL}{endpoint}"
        response = requests.request(method, url, headers=headers, json=data, params=params)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.HTTPError as e:
        error_data = e.response.json() if e.response.content else {}
        raise WhatsAppAPIError(
            error_data.get('error', 'API request failed'),
            e.response.status_code,
            error_data
        )
    except requests.exceptions.RequestException as e:
        raise WhatsAppAPIError(f"Network error: {str(e)}")

# Usage with enhanced error handling
def safe_send_message(to, text):
    try:
        return make_request('POST', '/messages', {'to': to, 'text': text})
    except WhatsAppAPIError as e:
        print(f"Failed to send message: {e.message}")
        if e.code == 429:
            print(f"Rate limited. Retry after: {e.details.get('retry_after', 'unknown')}")
        raise
```

## Webhook Handler

### Flask Webhook Handler

```python
from flask import Flask, request, jsonify
import hmac
import hashlib

app = Flask(__name__)
WEBHOOK_SECRET = 'your_webhook_secret'

def verify_webhook(payload, signature):
    expected_signature = hmac.new(
        WEBHOOK_SECRET.encode(),
        payload,
        hashlib.sha256
    ).hexdigest()
    return f"sha256={expected_signature}" == signature

@app.route('/webhook', methods=['POST'])
def webhook():
    try:
        payload = request.get_data()
        signature = request.headers.get('X-Webhook-Signature')
        
        if not verify_webhook(payload, signature):
            return jsonify({'error': 'Invalid signature'}), 401
        
        data = request.get_json()
        event = data.get('event')
        event_data = data.get('data')
        
        if event == 'message':
            handle_message(event_data)
        elif event == 'message_status':
            handle_message_status(event_data)
        elif event == 'group_event':
            handle_group_event(event_data)
        
        return jsonify({'status': 'OK'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def handle_message(data):
    print(f"New message from {data.get('from')}")
    # Process the message

def handle_message_status(data):
    print(f"Message {data.get('message_id')} status: {data.get('status')}")
    # Update message status

def handle_group_event(data):
    print(f"Group event: {data.get('event_type')}")
    # Handle group event

if __name__ == '__main__':
    app.run(port=3000)
```

## Complete Example

### WhatsApp Bot Example

```python
import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv('API_KEY')
BASE_URL = os.getenv('BASE_URL')

headers = {
    'X-API-KEY': API_KEY,
    'Content-Type': 'application/json'
}

class WhatsAppBot:
    def __init__(self):
        self.commands = {
            'help': self.show_help,
            'status': self.show_status,
            'echo': self.echo
        }
    
    def handle_message(self, message):
        text = message.get('text', '')
        from_number = message.get('from')
        
        if not text.startswith('/'):
            return  # Not a command
        
        parts = text[1:].split(' ', 1)
        command = parts[0]
        args = parts[1] if len(parts) > 1 else ''
        
        handler = self.commands.get(command)
        if handler:
            try:
                handler(from_number, args)
            except Exception as e:
                self.send_message(from_number, f"Error: {str(e)}")
        else:
            self.send_message(from_number, "Unknown command. Type /help for available commands.")
    
    def send_message(self, to, text):
        data = {'to': to, 'text': text}
        response = requests.post(f"{BASE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        return response.json()
    
    def show_help(self, to, args):
        help_text = """
Available commands:
/help - Show this help message
/status - Check bot status
/echo <text> - Echo back the provided text
        """
        self.send_message(to, help_text.strip())
    
    def show_status(self, to, args):
        try:
            response = requests.get(f"{BASE_URL}/status", headers=headers)
            response.raise_for_status()
            status = response.json().get('status', 'unknown')
            self.send_message(to, f"Bot is online. API status: {status}")
        except Exception:
            self.send_message(to, "Bot is online but API connection failed")
    
    def echo(self, to, args):
        self.send_message(to, args)

# Usage
bot = WhatsAppBot()

# In your webhook handler:
def handle_message(data):
    bot.handle_message(data)
```

This comprehensive Python implementation provides a solid foundation for integrating with the WhatsApp API.