---
sidebar_position: 2
---

# Installation

This guide will help you set up your environment to use the WhatsApp API.

## Prerequisites

Before you begin, ensure you have:
- A valid API key (contact your administrator)
- Node.js 14+ or Python 3.7+ (for examples)
- Basic knowledge of REST APIs

## Getting Your API Key

1. Contact your system administrator
2. Provide your application details
3. Receive your API key via email
4. Store it securely (never commit to version control)

## Setting Up Your Project

### JavaScript/Node.js

```bash
# Create a new project
mkdir whatsapp-api-project
cd whatsapp-api-project
npm init -y

# Install required packages
npm install axios dotenv
```

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

### Python

```bash
# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install required packages
pip install requests python-dotenv
```

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

### PHP

```bash
# Install Composer if not already installed
curl -sS https://getcomposer.org/installer | php

# Install required packages
composer require guzzlehttp/guzzle vlucas/phpdotenv
```

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

## Testing Your Setup

### JavaScript Example

```javascript
// test.js
require('dotenv').config();
const axios = require('axios');

const testConnection = async () => {
  try {
    const response = await axios.get(`${process.env.BASE_URL}/status`, {
      headers: {
        'X-API-KEY': process.env.API_KEY
      }
    });
    
    console.log('Connection successful:', response.data);
  } catch (error) {
    console.error('Connection failed:', error.response?.data || error.message);
  }
};

testConnection();
```

Run with:
```bash
node test.js
```

### Python Example

```python
# test.py
import os
import requests
from dotenv import load_dotenv

load_dotenv()

def test_connection():
    try:
        response = requests.get(
            f"{os.getenv('BASE_URL')}/status",
            headers={'X-API-KEY': os.getenv('API_KEY')}
        )
        
        print('Connection successful:', response.json())
    except Exception as e:
        print('Connection failed:', str(e))

test_connection()
```

Run with:
```bash
python test.py
```

### PHP Example

```php
<?php
// test.php
require_once 'vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$client = new GuzzleHttp\Client();

try {
    $response = $client->get($_ENV['BASE_URL'] . '/status', [
        'headers' => [
            'X-API-KEY' => $_ENV['API_KEY']
        ]
    ]);
    
    echo 'Connection successful: ' . $response->getBody();
} catch (Exception $e) {
    echo 'Connection failed: ' . $e->getMessage();
}
?>
```

Run with:
```bash
php test.php
```

## Next Steps

Once your setup is complete:
1. Follow the [Quick Start](./quick-start) guide
2. Learn about [Authentication](./authentication)
3. Explore [API Reference](./authentication)