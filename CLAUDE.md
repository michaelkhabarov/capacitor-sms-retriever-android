# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Capacitor 7 plugin for SMS retrieval on Android only. It allows retrieving SMS messages without requiring runtime permissions, specifically designed for OTP (One-Time Password) use cases. The plugin uses the Google Play Services SMS Retriever API.

**Package name**: `@michaelkhabarov/capacitor-sms-retriever`

## Common Commands

### Build
```bash
npm run build
```
Compiles TypeScript to ESM in `dist/esm/`, then bundles to `dist/plugin.js` using Rollup. Also generates API docs.

### Verify
```bash
npm run verify              # Android: cd android && ./gradlew clean build test
npm run verify:android      # Same as above
```

### Linting & Formatting
```bash
npm run lint                # Check ESLint and Prettier
npm run fmt                 # Auto-fix/format all
npm run eslint              # TypeScript linting
npm run prettier            # Java/TS/HTML/CSS formatting
```

### Documentation
```bash
npm run docgen              # Generate API docs and update README.md
```

### Development
```bash
npm run watch               # Watch TypeScript compilation
```

## Architecture

### TypeScript Layer (src/)
- **definitions.ts**: Plugin interface (`CapacitorSmsRetrieverPlugin`) with two methods:
  - `startListening()`: Returns `Promise<StartSuccessResponse>` with SMS body
  - `stopListening()`: Returns `Promise<void>`
- **index.ts**: Registers the plugin with Capacitor using `registerPlugin()`

### Android Layer (android/src/main/java/com/skmd/capacitor/smsretriever/)
- **CapacitorSmsRetrieverPlugin.java**: Main plugin class
  - Uses Google Play Services `SmsRetrieverClient`
  - Registers `SmsBroadcastReceiver` to listen for SMS_RETRIEVED_ACTION
  - Handles receiver registration with RECEIVER_EXPORTED flag for Android 13+ (Tiramisu)
- **SmsBroadcastReceiver.java**: BroadcastReceiver implementation
  - Extracts SMS message from intent extras
  - Resolves/rejects the PluginCall with SMS body or timeout error

### Build Configuration
- **android/build.gradle**:
  - Targets Android SDK 35, min SDK 23
  - Java 17 source/target compatibility
  - Android Gradle Plugin: 8.7.2
  - Key dependency: `com.google.android.gms:play-services-auth-api-phone:18.1.0`
  - AndroidX library versions updated for Capacitor 7

### Platform Support
- **Android**: Fully functional using SMS Retriever API (Android only plugin)
