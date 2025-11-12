/**
 * Forms Page Object
 * Contains selectors and methods for interacting with the Forms screen
 */
class FormsPage {
  // Selectors
  get formsTab() {
    return $("~Forms");
  }

  get textInput() {
    return $("~text-input");
  }

  get inputTextResult() {
    return $("~input-text-result");
  }

  get switchElement() {
    return $("~switch");
  }

  get switchText() {
    return $("~switch-text");
  }

  get dropdown() {
    return $("~Dropdown");
  }

  get activeButton() {
    return $("~button-Active");
  }

  // Methods for interactions

  /**
   * Navigate to the Forms tab
   */
  async navigateToFormsTab() {
    await this.formsTab.click();
    await browser.pause(1000);
  }

  /**
   * Enter text into the input field
   * @param {string} text - Text to enter
   */
  async enterText(text) {
    await this.textInput.setValue(text);
    await browser.pause(500);
  }

  /**
   * Get the result text from input field
   * @returns {Promise<string>} The result text
   */
  async getInputResultText() {
    return await this.inputTextResult.getText();
  }

  /**
   * Toggle the switch
   */
  async toggleSwitch() {
    await this.switchElement.click();
    await browser.pause(500);
  }

  /**
   * Get the switch status text
   * @returns {Promise<string>} The switch text
   */
  async getSwitchText() {
    return await this.switchText.getText();
  }

  /**
   * Select an option from the dropdown
   * @param {string} optionText - The option text to select
   */
  async selectDropdownOption(optionText) {
    await this.dropdown.click();
    await browser.pause(500);

    // Find and click the option using xpath
    const dropdownOption = await browser.$(
      `//android.widget.CheckedTextView[@text="${optionText}"]`
    );
    await dropdownOption.click();
    await browser.pause(500);
  }

  /**
   * Click the Active button
   */
  async clickActiveButton() {
    await this.activeButton.click();
    await browser.pause(1000);
  }

  /**
   * Click the OK button on the popup
   */
  async clickOkButton() {
    const okButton = await browser.$('//android.widget.Button[@text="OK"]');
    await okButton.click();
    await browser.pause(500);
  }
}

export default new FormsPage();
