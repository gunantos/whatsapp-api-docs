---
sidebar_position: 4
---

# PHP Examples

This page provides PHP examples for common WhatsApp API operations.

## Setup

### Installation

```bash
composer require guzzlehttp/guzzle vlucas/phpdotenv
```

### Environment Configuration

Create a `.env` file:
```
API_KEY=your_api_key_here
BASE_URL=https://api.whatsapp.com/v1
```

### Basic Setup

```php
<?php
require_once 'vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$apiKey = $_ENV['API_KEY'];
$baseUrl = $_ENV['BASE_URL'];

$client = new Client([
    'base_uri' => $baseUrl,
    'headers' => [
        'X-API-KEY' => $apiKey,
        'Content-Type' => 'application/json'
    ]
]);
?>
```

## Authentication

### Check API Status

```php
<?php
function checkStatus($client) {
    try {
        $response = $client->get('/status');
        $data = json_decode($response->getBody(), true);
        echo "API Status: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Status check failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

## Sessions

### Create Session

```php
<?php
function createSession($client) {
    try {
        $response = $client->post('/sessions', [
            'json' => []
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Session created: " . print_r($data, true);
        
        // Save QR code to file
        $qrData = explode(',', $data['qr'])[1];
        file_put_contents('qr.png', base64_decode($qrData));
        
        return $data;
    } catch (RequestException $e) {
        echo "Session creation failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

### Check Session Status

```php
<?php
function getSessionStatus($client) {
    try {
        $response = $client->get('/sessions/status');
        $data = json_decode($response->getBody(), true);
        echo "Session status: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Session status check failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

### Logout Session

```php
<?php
function logoutSession($client) {
    try {
        $response = $client->post('/sessions/logout');
        $data = json_decode($response->getBody(), true);
        echo "Session logged out: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Session logout failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

## Messages

### Send Text Message

```php
<?php
function sendTextMessage($client, $to, $text) {
    try {
        $response = $client->post('/messages', [
            'json' => [
                'to' => $to,
                'text' => $text
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendTextMessage($client, '1234567890', 'Hello from WhatsApp API!');
?>
```

### Send Media Message

```php
<?php
function sendMediaMessage($client, $to, $mediaType, $mediaUrl, $caption = '') {
    try {
        $response = $client->post('/messages', [
            'json' => [
                'to' => $to,
                'type' => $mediaType,
                'media_url' => $mediaUrl,
                'caption' => $caption
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Media message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Media message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendMediaMessage($client, '1234567890', 'image', 'https://example.com/image.jpg', 'Check this image!');
?>
```

### Send Location Message

```php
<?php
function sendLocationMessage($client, $to, $latitude, $longitude, $name = '') {
    try {
        $response = $client->post('/messages', [
            'json' => [
                'to' => $to,
                'type' => 'location',
                'latitude' => $latitude,
                'longitude' => $longitude,
                'name' => $name
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Location message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Location message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendLocationMessage($client, '1234567890', 37.7749, -122.4194, 'San Francisco');
?>
```

### Send Contact Message

```php
<?php
function sendContactMessage($client, $to, $contact) {
    try {
        $response = $client->post('/messages', [
            'json' => [
                'to' => $to,
                'type' => 'contact',
                'contact' => $contact
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Contact message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Contact message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendContactMessage($client, '1234567890', [
    'name' => 'John Doe',
    'phone' => '1234567890',
    'email' => 'john@example.com',
    'organization' => 'Example Inc'
]);
?>
```

### Check Message Status

```php
<?php
function getMessageStatus($client, $messageId) {
    try {
        $response = $client->get("/messages/{$messageId}/status");
        $data = json_decode($response->getBody(), true);
        echo "Message status: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Message status check failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

## Groups

### Create Group

```php
<?php
function createGroup($client, $name, $participants) {
    try {
        $response = $client->post('/groups', [
            'json' => [
                'name' => $name,
                'participants' => $participants
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Group created: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Group creation failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
createGroup($client, 'My Group', ['1234567890', '0987654321']);
?>
```

### Add Group Participants

```php
<?php
function addGroupParticipants($client, $groupId, $participants) {
    try {
        $response = $client->post("/groups/{$groupId}/participants", [
            'json' => [
                'action' => 'add',
                'participants' => $participants
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Participants added: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Adding participants failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
addGroupParticipants($client, 'group_123', ['1234567890']);
?>
```

### Send Group Message

```php
<?php
function sendGroupMessage($client, $groupId, $text) {
    try {
        $response = $client->post("/groups/{$groupId}/messages", [
            'json' => [
                'text' => $text
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Group message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Group message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendGroupMessage($client, 'group_123', 'Hello group!');
?>
```

## Business Features

### Get Business Profile

```php
<?php
function getBusinessProfile($client) {
    try {
        $response = $client->get('/business/profile');
        $data = json_decode($response->getBody(), true);
        echo "Business profile: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Business profile fetch failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

### Update Business Profile

```php
<?php
function updateBusinessProfile($client, $profileData) {
    try {
        $response = $client->put('/business/profile', [
            'json' => $profileData
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Business profile updated: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Business profile update failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
updateBusinessProfile($client, [
    'business_name' => 'Updated Business Name',
    'email' => 'new@business.com',
    'description' => 'Updated description'
]);
?>
```

### Create Message Template

```php
<?php
function createTemplate($client, $templateData) {
    try {
        $response = $client->post('/business/templates', [
            'json' => $templateData
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Template created: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Template creation failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
createTemplate($client, [
    'name' => 'welcome_message',
    'category' => 'ACCOUNT_UPDATE',
    'language' => 'en_US',
    'components' => [
        [
            'type' => 'body',
            'text' => 'Hello {{1}}, welcome to {{2}}!'
        ]
    ]
]);
?>
```

### Send Template Message

```php
<?php
function sendTemplateMessage($client, $to, $templateName, $language, $parameters = []) {
    try {
        $response = $client->post('/messages', [
            'json' => [
                'to' => $to,
                'type' => 'template',
                'template' => [
                    'name' => $templateName,
                    'language' => $language,
                    'components' => [
                        [
                            'type' => 'body',
                            'parameters' => $parameters
                        ]
                    ]
                ]
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Template message sent: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Template message send failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
sendTemplateMessage($client, '1234567890', 'welcome_message', 'en_US', [
    ['type' => 'text', 'text' => 'John'],
    ['type' => 'text', 'text' => 'Our Business']
]);
?>
```

## Webhooks

### Create Webhook

```php
<?php
function createWebhook($client, $url, $events) {
    try {
        $response = $client->post('/webhooks', [
            'json' => [
                'url' => $url,
                'events' => $events
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Webhook created: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Webhook creation failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
createWebhook($client, 'https://your-app.com/webhook', ['message', 'message_status']);
?>
```

### List Webhooks

```php
<?php
function listWebhooks($client) {
    try {
        $response = $client->get('/webhooks');
        $data = json_decode($response->getBody(), true);
        echo "Webhooks: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Webhook list failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

### Delete Webhook

```php
<?php
function deleteWebhook($client, $webhookId) {
    try {
        $response = $client->delete("/webhooks/{$webhookId}");
        $data = json_decode($response->getBody(), true);
        echo "Webhook deleted: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Webhook deletion failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

## Analytics

### Get Message Analytics

```php
<?php
function getMessageAnalytics($client, $startDate, $endDate) {
    try {
        $response = $client->get('/analytics/messages', [
            'query' => [
                'start_date' => $startDate,
                'end_date' => $endDate
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "Message analytics: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "Message analytics fetch failed: " . $e->getMessage();
        throw $e;
    }
}

// Usage
getMessageAnalytics($client, '2023-01-01', '2023-01-31');
?>
```

### Get User Analytics

```php
<?php
function getUserAnalytics($client, $startDate, $endDate) {
    try {
        $response = $client->get('/analytics/users', [
            'query' => [
                'start_date' => $startDate,
                'end_date' => $endDate
            ]
        ]);
        $data = json_decode($response->getBody(), true);
        echo "User analytics: " . print_r($data, true);
        return $data;
    } catch (RequestException $e) {
        echo "User analytics fetch failed: " . $e->getMessage();
        throw $e;
    }
}
?>
```

## Error Handling

### Enhanced Error Handling

```php
<?php
class WhatsAppAPIError extends Exception {
    protected $code;
    protected $details;
    
    public function __construct($message, $code = null, $details = null) {
        parent::__construct($message);
        $this->code = $code;
        $this->details = $details;
    }
    
    public function getCode() {
        return $this->code;
    }
    
    public function getDetails() {
        return $this->details;
    }
}

function makeRequest($client, $method, $endpoint, $data = null, $params = null) {
    try {
        $options = [];
        if ($data) {
            $options['json'] = $data;
        }
        if ($params) {
            $options['query'] = $params;
        }
        
        $response = $client->request($method, $endpoint, $options);
        return json_decode($response->getBody(), true);
    } catch (RequestException $e) {
        if ($e->hasResponse()) {
            $response = $e->getResponse();
            $errorData = json_decode($response->getBody(), true);
            throw new WhatsAppAPIError(
                $errorData['error'] ?? 'API request failed',
                $response->getStatusCode(),
                $errorData
            );
        } else {
            throw new WhatsAppAPIError("Network error: " . $e->getMessage());
        }
    }
}

// Usage with enhanced error handling
function safeSendMessage($client, $to, $text) {
    try {
        return makeRequest($client, 'POST', '/messages', [
            'to' => $to,
            'text' => $text
        ]);
    } catch (WhatsAppAPIError $e) {
        echo "Failed to send message: " . $e->getMessage();
        if ($e->getCode() == 429) {
            echo "Rate limited. Retry after: " . ($e->getDetails()['retry_after'] ?? 'unknown');
        }
        throw $e;
    }
}
?>
```

## Webhook Handler

### Slim Framework Webhook Handler

```php
<?php
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Factory\AppFactory;

require __DIR__ . '/vendor/autoload.php';

$app = AppFactory::create();
$WEBHOOK_SECRET = 'your_webhook_secret';

function verifyWebhook($payload, $signature) {
    $expectedSignature = hash_hmac('sha256', $payload, $WEBHOOK_SECRET);
    return hash_equals("sha256=$expectedSignature", $signature);
}

$app->post('/webhook', function (Request $request, Response $response) {
    try {
        $payload = $request->getBody()->getContents();
        $signature = $request->getHeaderLine('X-Webhook-Signature');
        
        if (!verifyWebhook($payload, $signature)) {
            $response->getBody()->write(json_encode(['error' => 'Invalid signature']));
            return $response->withStatus(401)->withHeader('Content-Type', 'application/json');
        }
        
        $data = json_decode($payload, true);
        $event = $data['event'] ?? null;
        $eventData = $data['data'] ?? null;
        
        if ($event === 'message') {
            handleMessage($eventData);
        } elseif ($event === 'message_status') {
            handleMessageStatus($eventData);
        } elseif ($event === 'group_event') {
            handleGroupEvent($eventData);
        }
        
        $response->getBody()->write(json_encode(['status' => 'OK']));
        return $response->withHeader('Content-Type', 'application/json');
    } catch (Exception $e) {
        $response->getBody()->write(json_encode(['error' => $e->getMessage()]));
        return $response->withStatus(500)->withHeader('Content-Type', 'application/json');
    }
});

function handleMessage($data) {
    echo "New message from " . ($data['from'] ?? 'unknown');
    // Process the message
}

function handleMessageStatus($data) {
    echo "Message " . ($data['message_id'] ?? 'unknown') . " status: " . ($data['status'] ?? 'unknown');
    // Update message status
}

function handleGroupEvent($data) {
    echo "Group event: " . ($data['event_type'] ?? 'unknown');
    // Handle group event
}

$app->run();
?>
```

## Complete Example

### WhatsApp Bot Example

```php
<?php
require_once 'vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$apiKey = $_ENV['API_KEY'];
$baseUrl = $_ENV['BASE_URL'];

$client = new Client([
    'base_uri' => $baseUrl,
    'headers' => [
        'X-API-KEY' => $apiKey,
        'Content-Type' => 'application/json'
    ]
]);

class WhatsAppBot {
    private $client;
    private $commands;
    
    public function __construct($client) {
        $this->client = $client;
        $this->commands = [
            'help' => [$this, 'showHelp'],
            'status' => [$this, 'showStatus'],
            'echo' => [$this, 'echo']
        ];
    }
    
    public function handleMessage($message) {
        $text = $message['text'] ?? '';
        $from = $message['from'] ?? '';
        
        if (empty($text) || $text[0] !== '/') {
            return; // Not a command
        }
        
        $parts = explode(' ', substr($text, 1), 2);
        $command = $parts[0];
        $args = $parts[1] ?? '';
        
        if (isset($this->commands[$command])) {
            try {
                call_user_func($this->commands[$command], $from, $args);
            } catch (Exception $e) {
                $this->sendMessage($from, "Error: " . $e->getMessage());
            }
        } else {
            $this->sendMessage($from, "Unknown command. Type /help for available commands.");
        }
    }
    
    public function sendMessage($to, $text) {
        $response = $this->client->post('/messages', [
            'json' => [
                'to' => $to,
                'text' => $text
            ]
        ]);
        return json_decode($response->getBody(), true);
    }
    
    public function showHelp($to, $args) {
        $helpText = <<<EOT
Available commands:
/help - Show this help message
/status - Check bot status
/echo <text> - Echo back the provided text
EOT;
        $this->sendMessage($to, trim($helpText));
    }
    
    public function showStatus($to, $args) {
        try {
            $response = $this->client->get('/status');
            $status = json_decode($response->getBody(), true)['status'] ?? 'unknown';
            $this->sendMessage($to, "Bot is online. API status: $status");
        } catch (Exception $e) {
            $this->sendMessage($to, "Bot is online but API connection failed");
        }
    }
    
    public function echo($to, $args) {
        $this->sendMessage($to, $args);
    }
}

// Usage
$bot = new WhatsAppBot($client);

// In your webhook handler:
function handleMessage($data) {
    global $bot;
    $bot->handleMessage($data);
}
?>
```

This comprehensive PHP implementation provides a solid foundation for integrating with the WhatsApp API.