import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { radioBtnPage } from '../../playwright-practice/pages/radioBtn/radioBtnPage';

test('radioBtn', async ({ page }) => {
    const radiobtnPage = new radioBtnPage(page);

    await radiobtnPage.clickradioBtnMenu();
    await radiobtnPage.clickredRadio();
    await radiobtnPage.clicktennisRadio();

})