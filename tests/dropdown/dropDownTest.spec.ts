import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { dropdownPage } from '../../playwright-practice/pages/dropdown/dropdownPage';

test('dropdown', async ({ page }) => {
    const dropdown = new dropdownPage(page);

    await dropdown.clickdropDownMenu();

    await dropdown.clickdropDown();

    await dropdown.selectOption1();

    await dropdown.goBackToPreviousPage();

    await dropdown.clickcustomdropDownMenu();

    await dropdown.clickcustomdropDown();

    await dropdown.clickCustomOption();

})

