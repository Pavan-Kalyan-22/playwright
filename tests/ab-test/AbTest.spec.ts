import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { abtestingPage } from '../../playwright-practice/pages/ab-testing/abtestingPage';

test('Verify A/B Testing page', async ({ page }) => {

    // Create Page Object
    const abTestingPage = new abtestingPage(page);

    // Click A/B Testing link
    await abTestingPage.clickABTestingLink();

    // Verify heading
    await expect(abTestingPage.heading).toHaveText(
        /^(A\/B Test Control|A\/B Test Variation 1)$/
    );
});