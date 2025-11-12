import FormsPage from "../pageobjects/forms.page.js";

/**
 * Forms E2E Test Suite
 * This test suite validates the complete flow of the Forms screen
 * including text input, switch toggle, dropdown selection, and button interaction
 */
describe("Forms E2E Test", () => {
  it("should complete the forms flow successfully", async () => {
    // Step 1: Click on the "Forms" tab
    await FormsPage.navigateToFormsTab();

    // Step 2: Enter text "ABCDEF" into the input field
    await FormsPage.enterText("ABCDEF");

    // Verify the text was entered
    const resultText = await FormsPage.getInputResultText();
    expect(resultText).toBe("ABCDEF");

    // Step 3: Click to turn the switch ON
    await FormsPage.toggleSwitch();

    // Verify switch text changed
    const switchStatusText = await FormsPage.getSwitchText();
    expect(switchStatusText).toBe("Click to turn the switch OFF");

    // Step 4: Select "Appium is awesome" from the dropdown
    await FormsPage.selectDropdownOption("Appium is awesome");

    // Step 5: Click on the "Active" button
    await FormsPage.clickActiveButton();

    // Step 6: Click on OK in the displayed pop-up
    await FormsPage.clickOkButton();

    console.log("✅ All test steps completed successfully!");
  });
});
