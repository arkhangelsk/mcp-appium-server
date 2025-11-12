import { config as baseConfig } from "./wdio.conf.js";

export const config: WebdriverIO.Config = {
  ...baseConfig,

  // Override capabilities for iOS
  capabilities: [
    {
      // capabilities for local Appium native app tests on iOS Simulator
      platformName: "iOS",
      "appium:deviceName": "iPhone 16",
      "appium:platformVersion": "18.6",
      "appium:automationName": "XCUITest",
      "appium:app":
        "/Users/ambreenkhan/ambysan/mcp-appium-server/app/ios/wdio.zip",
      "appium:noReset": false,
      "appium:newCommandTimeout": 300,
    },
  ],

  // Increase timeouts for iOS
  connectionRetryTimeout: 300000,
  connectionRetryCount: 3,
};
