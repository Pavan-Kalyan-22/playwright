import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { dynamicLoading } from '../../playwright-practice/pages/dynamicLoading/dynamicLoadingPage';

test('dynamicLoading', async ({ page }) => {

    const dynamicLoadingPage = new dynamicLoading(page);

    await dynamicLoadingPage.clickmenu();
    await dynamicLoadingPage.clickexample1();
    await dynamicLoadingPage.clickexample1Start();
    await expect(dynamicLoadingPage.example1txt).toHaveText("Hello World!");
    await dynamicLoadingPage.goBackToPreviousPage();
    await dynamicLoadingPage.clickexample2();
    await dynamicLoadingPage.clickexample2Start();
    await expect(dynamicLoadingPage.example2txt).toHaveText("Hello World!");




});