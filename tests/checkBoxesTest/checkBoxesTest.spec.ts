import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { checkBoxesPage } from '../../playwright-practice/pages/checkBoxes/checkBoxesPage';

test('CheckBox Test', async ({ page }) => {
    const checkBoxes = new checkBoxesPage(page);

    await checkBoxes.clickCheckBoxMenu();
    await checkBoxes.clickCheckBox1();
    await checkBoxes.clickCheckBox2();
})