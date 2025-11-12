import SwipePage from "../pageobjects/swipe.page.js";

describe("Swipe E2E Test", () => {
  it("should navigate to swipe tab and extract all card descriptions", async () => {
    // Step 1: Navigate to the Swipe tab
    await SwipePage.navigateToSwipeTab();

    // Step 2: Get all card descriptions by swiping through the carousel
    const descriptions = await SwipePage.getAllCardDescriptions();

    // Verify we collected all 6 descriptions
    expect(descriptions).toHaveLength(6);

    // Verify the descriptions are not empty
    descriptions.forEach((description, index) => {
      expect(description).toBeTruthy();
      console.log(
        `✓ Card ${index + 1} description extracted: "${description}"`
      );
    });

    // Verify specific card content
    expect(descriptions[0]).toContain("fully open source");
    expect(descriptions[1]).toContain("great community");
    expect(descriptions[2]).toContain("JS Foundation");
    expect(descriptions[3]).toContain("actively speaking");
    expect(descriptions[4]).toContain("helper functions");
    expect(descriptions[5]).toContain("TDD and BDD");

    console.log("✅ All card descriptions successfully extracted!");
  });
});
