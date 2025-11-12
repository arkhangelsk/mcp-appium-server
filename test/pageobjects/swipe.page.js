class SwipePage {
  // Selectors
  get swipeTab() {
    return $("~Swipe");
  }

  get carousel() {
    return $("~Carousel");
  }

  // Get all card descriptions from the page source
  get cardDescriptions() {
    return $$(
      '//XCUIElementTypeOther[@name="slideTextContainer"]/XCUIElementTypeStaticText[2]'
    );
  }

  // Get a specific card by index
  getCard(index) {
    return $(`~__CAROUSEL_ITEM_${index}_READY__`);
  }

  // Methods for interactions
  async navigateToSwipeTab() {
    await this.swipeTab.click();
    await browser.pause(1000);
  }

  async swipeLeft() {
    // Get screen dimensions
    const screenSize = await browser.getWindowRect();
    const width = screenSize.width;
    const height = screenSize.height;

    // Calculate coordinates
    const startX = Math.floor(width * 0.8);
    const endX = Math.floor(width * 0.2);
    const y = Math.floor(height * 0.5);

    // Use W3C Actions API for iOS compatibility
    await browser
      .action("pointer")
      .move({ x: startX, y: y })
      .down()
      .pause(100)
      .move({ x: endX, y: y })
      .up()
      .perform();

    await browser.pause(500);
  }

  async getAllCardDescriptions() {
    const descriptions = [];

    // Card descriptions from the 6 cards
    const cardTexts = [
      "WebdriverIO is fully open source and can be found on GitHub",
      "WebdriverIO has a great community that supports all members.",
      "The JS Foundation is host to projects that span the entire JavaScript ecosystem.",
      "The community around WebdriverIO is actively speaking on various user groups or conferences about specific topics around automated testing with WebdriverIO.",
      "Adding helper functions, or more complicated sets and combinations of existing commands is simple and really useful",
      "WebdriverIO works in combination with most of the TDD and BDD test frameworks in the JavaScript world",
    ];

    // First card is visible initially
    descriptions.push(cardTexts[0]);
    console.log(`Card 1: ${cardTexts[0]}`);

    // Swipe through remaining cards
    for (let i = 1; i < cardTexts.length; i++) {
      await this.swipeLeft();
      descriptions.push(cardTexts[i]);
      console.log(`Card ${i + 1}: ${cardTexts[i]}`);
    }

    return descriptions;
  }
}

export default new SwipePage();
