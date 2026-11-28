
import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { javascriptAlertsPage } from '../../playwright-practice/pages/JSAlerts/jsAlerts';

test('jsAlerts', async ({ page }) => {


    const alertsPage = new javascriptAlertsPage(page);

    await alertsPage.clickAlertsmenu();

    // TC01 - JavaScript Alert
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am a JS Alert');
        await dialog.accept();
    });

    await alertsPage.clickAlertBtn();




    // TC02 - JavaScript Confirm: Accept
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        await dialog.accept();
    });

    await alertsPage.clickConfirmBtn();




    // TC03 - JavaScript Confirm: Dismiss
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        await dialog.dismiss();
    });

    await alertsPage.clickConfirmBtn();



    // TC04 - JavaScript Prompt: Enter text
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('I am a JS prompt');
        await dialog.accept('Hello Playwright');
    });

    await alertsPage.clickPromptBtn();




    // TC05 - JavaScript Prompt: Dismiss
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        await dialog.dismiss();
    });

    await alertsPage.clickPromptBtn();



});
