import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { addRemoveElementsPage } from '../../playwright-practice/pages/addRemoveElements/addRemoveElementsPage';

test('Add a element and delete', async ({ page }) => {

    const addremovePage = new addRemoveElementsPage(page);

    await addremovePage.clickAddRemoveBtn();

    await addremovePage.clickAddElementBtn();

    await addremovePage.clickDeleteBtn();


});
