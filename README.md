# Capacitor SMS Retriever

Android-only plugin for Capacitor 7 that retrieves SMS messages without requiring runtime permissions. Suitable for OTP (One-Time Password) use cases using the Google Play Services SMS Retriever API.

## Installation

```bash
npm install @michaelkhabarov/capacitor-sms-retriever
```

## Platform Support

- Android: Fully supported
- iOS: Not supported
- Web: Not supported

## Usage

```typescript
import { CapacitorSmsRetriever } from "@michaelkhabarov/capacitor-sms-retriever";

// Start listening for SMS
CapacitorSmsRetriever.startListening()
  .then((res) => {
    console.log("SMS Content", res.body);
  })
  .catch((err) => {
    console.log("Failed", err);
  });

// Stop listening
CapacitorSmsRetriever.stopListening();
```

## API

### `startListening()`

Starts listening for incoming SMS messages.

**Returns:** `Promise<{ body: string }>`

### `stopListening()`

Stops listening for SMS messages.

**Returns:** `Promise<void>`

## Requirements

- Capacitor 7.0.0 or higher
- Android SDK 23 (Android 6.0) or higher
- Android Gradle Plugin 8.7.2
- Google Play Services (play-services-auth-api-phone 18.1.0)

## How It Works

This plugin uses the Google Play Services SMS Retriever API, which allows your app to automatically retrieve verification codes from SMS messages without requiring the READ_SMS permission. The SMS message must be formatted according to Google's requirements (max 140 bytes, contains a hash string identifying your app).

For more information, see the [SMS Retriever API documentation](https://developers.google.com/identity/sms-retriever/overview).
