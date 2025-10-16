# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Capacitor 6 plugin for SMS retrieval on Android (and iOS). It allows retrieving SMS messages without requiring runtime permissions, specifically designed for OTP (One-Time Password) use cases. The plugin uses the Google Play Services SMS Retriever API on Android.

**Package name**: `@aalzehla/capacitor-sms-retriever`

## Common Commands

### Build
```bash
npm run build
```
Compiles TypeScript to ESM in `dist/esm/`, then bundles to `dist/plugin.js` using Rollup. Also generates API docs.

### Verify All Platforms
```bash
npm run verify              # iOS + Android + Web
npm run verify:android      # Android only: cd android && ./gradlew clean build test
npm run verify:web          # Web only: runs build
```

### Linting & Formatting
```bash
npm run lint                # Check ESLint, Prettier, SwiftLint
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
- **definitions.ts**: Plugin interface (`CapacitorSmsRetrieverPlugin`) with three methods:
  - `startListening()`: Returns `Promise<StartSuccessResponse>` with SMS body
  - `stopListening()`: Returns `Promise<void>`
  - `present()`: Returns `Promise<{ code: string }>` (iOS only)
- **index.ts**: Registers the plugin with Capacitor using `registerPlugin()`
- **web.ts**: Web platform stub (not functional for this plugin)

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
  - Targets Android SDK 34, min SDK 25
  - Java 17 source/target compatibility
  - Key dependency: `com.google.android.gms:play-services-auth-api-phone:17.5.0`
  - Note: There are some unused Google Play Services dependencies (Maps, Location, Games) that could be removed

### Platform Support
- **Android**: Fully functional using SMS Retriever API
- **iOS**: Has `present()` method (implementation in native iOS code not visible in this repo)
- **Web**: Stub implementation only
