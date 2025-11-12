# Appium WebdriverIO Test Automation

This project contains E2E test automation for a mobile application using Appium and WebdriverIO, supporting both Android and iOS platforms.

**Note:** This project uses the sample mobile app (`wdiodemoapp`) provided by WebdriverIO for demonstration and testing purposes.

## Project Structure

```
mcp-appium-server/
├── app/
│   ├── android/          # Android app files
│   └── ios/              # iOS app files (wdio.zip)
├── test/
│   ├── pageobjects/      # Page Object Model files
│   │   ├── forms.page.js # Android Forms screen
│   │   └── swipe.page.js # iOS Swipe screen
│   └── specs/            # Test specification files
│       ├── forms.e2e.test.js  # Android Forms E2E test
│       └── swipe.e2e.test.js  # iOS Swipe E2E test
├── wdio.conf.ts          # Base WebdriverIO configuration
├── wdio.android.conf.ts  # Android-specific configuration
├── wdio.ios.conf.ts      # iOS-specific configuration
└── package.json
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Appium installed globally (`npm install -g appium`)
- Android SDK (for Android tests)
- Xcode (for iOS tests, macOS only)
- Android Emulator or iOS Simulator running

## Installation

```bash
npm install
```

## Test Cases

### Android - Forms E2E Test

**File:** `test/specs/forms.e2e.test.js`

**Test Flow:**

1. Navigate to the Forms tab
2. Enter text "ABCDEF" into the input field
3. Verify the text was entered correctly
4. Toggle the switch ON
5. Verify switch status text changed
6. Select "Appium is awesome" from the dropdown
7. Click on the "Active" button
8. Click OK on the displayed pop-up

**Run Command:**

```bash
npx wdio run wdio.android.conf.ts --spec test/specs/forms.e2e.test.js
```

**Expected Result:** ✅ 1 passing (~12s)

### iOS - Swipe E2E Test

**File:** `test/specs/swipe.e2e.test.js`

**Test Flow:**

1. Navigate to the Swipe tab
2. Swipe through the carousel and extract descriptions from all 6 cards
3. Verify all 6 descriptions were collected
4. Validate specific content in each card

**Card Descriptions:**

1. "WebdriverIO is fully open source and can be found on GitHub"
2. "WebdriverIO has a great community that supports all members."
3. "The JS Foundation is host to projects that span the entire JavaScript ecosystem."
4. "The community around WebdriverIO is actively speaking on various user groups or conferences about specific topics around automated testing with WebdriverIO."
5. "Adding helper functions, or more complicated sets and combinations of existing commands is simple and really useful"
6. "WebdriverIO works in combination with most of the TDD and BDD test frameworks in the JavaScript world"

**Run Command:**

```bash
npx wdio run wdio.ios.conf.ts --spec test/specs/swipe.e2e.test.js
```

**Expected Result:** ✅ 1 passing (~10s)

## Running Tests

### Run All Tests

```bash
npx wdio run wdio.conf.ts
```

### Run Android Tests

```bash
npx wdio run wdio.android.conf.ts
```

### Run iOS Tests

```bash
npx wdio run wdio.ios.conf.ts
```

### Run Specific Test File

```bash
npx wdio run wdio.android.conf.ts --spec test/specs/forms.e2e.test.js
npx wdio run wdio.ios.conf.ts --spec test/specs/swipe.e2e.test.js
```

## Configuration

### Android Configuration (`wdio.android.conf.ts`)

- Platform: Android 12.1 (API Level 32)
- Automation: UIAutomator2
- App: `com.wdiodemoapp`
- Device: Android Emulator (sdk_gphone64_arm64)

### iOS Configuration (`wdio.ios.conf.ts`)

- Platform: iOS 18.6
- Automation: XCUITest
- App: `app/ios/wdio.zip`
- Device: iPhone 16 Simulator
- Session Timeout: 300 seconds (for app installation)

## Page Object Model

This project follows the Page Object Model (POM) design pattern for better maintainability and reusability.

### Forms Page (`test/pageobjects/forms.page.js`)

- **Selectors:** Forms tab, text input, result field, switch, dropdown, buttons
- **Methods:**
  - `navigateToFormsTab()` - Navigate to Forms tab
  - `enterText(text)` - Enter text in input field
  - `getInputResultText()` - Get input result text
  - `toggleSwitch()` - Toggle switch element
  - `getSwitchText()` - Get switch status text
  - `selectDropdownOption(optionText)` - Select dropdown option
  - `clickActiveButton()` - Click Active button
  - `clickOkButton()` - Click OK on popup

### Swipe Page (`test/pageobjects/swipe.page.js`)

- **Selectors:** Swipe tab, carousel, card descriptions
- **Methods:**
  - `navigateToSwipeTab()` - Navigate to Swipe tab
  - `swipeLeft()` - Perform left swipe gesture using W3C Actions API
  - `getAllCardDescriptions()` - Swipe through and extract all card descriptions

## Technical Notes

### W3C Actions API for iOS Gestures

The iOS tests use the W3C Actions API for gesture automation, which is the modern standard and fully compatible with XCUITest driver:

```javascript
await browser
  .action("pointer")
  .move({ x: startX, y: startY })
  .down()
  .pause(100)
  .move({ x: endX, y: endY })
  .up()
  .perform();
```

**Note:** The deprecated `touchPerform()` method (JSON Wire Protocol) is NOT compatible with iOS/XCUITest as it uses HTTP GET with request body, which violates W3C WebDriver specification.

### Timeout Configuration

iOS tests require increased timeout settings due to app installation from zip files:

- `newCommandTimeout`: 300 seconds
- `connectionRetryTimeout`: 300000 ms
- `connectionRetryCount`: 3

## Troubleshooting

### Android Tests

- Ensure Android Emulator is running before executing tests
- Verify `com.wdiodemoapp` is installed on the emulator
- Check Android SDK path is properly configured

### iOS Tests

- Ensure iOS Simulator is running (iPhone 16 with iOS 18.6)
- Verify Xcode Command Line Tools are installed
- Check that `app/ios/wdio.zip` exists and contains valid app bundle
- If session creation times out, the app installation may need more time (already configured with 300s timeout)

### Common Issues

- **Appium not found:** Install globally with `npm install -g appium`
- **Element not found:** Check selectors in page object files
- **Timeout errors:** Increase timeout values in configuration files
- **Gesture failures on iOS:** Use W3C Actions API instead of deprecated touchPerform

## Test Results

### Android Forms Test

- **Status:** ✅ Passing
- **Duration:** ~12 seconds
- **Validations:** 6 assertions

### iOS Swipe Test

- **Status:** ✅ Passing
- **Duration:** ~10 seconds
- **Validations:** 12 assertions (6 cards × 2 checks each)

## License

ISC
