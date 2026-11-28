import { Page, Locator } from '@playwright/test';

export class javascriptAlertsPage {
    readonly page: Page;
    readonly alertBtn: Locator;
    readonly confirmBtn: Locator;
    readonly promptBtn: Locator;
    readonly alertsMenu: Locator;

    constructor(page: Page) {
        this.page = page;

        this.alertBtn = page.getByRole('button', {
            name: 'Click for JS Alert',
            exact: true,
        });
        this.alertsMenu = page.getByRole('link', {
            name: 'JavaScript Alerts',
            exact: true,
        });

        this.confirmBtn = page.getByRole('button', {
            name: 'Click for JS Confirm',
            exact: true,
        });

        this.promptBtn = page.getByRole('button', {
            name: 'Click for JS Prompt',
            exact: true,
        });

    }

    async clickAlertBtn(): Promise<void> {
        await this.alertBtn.click();
    }

    async clickConfirmBtn(): Promise<void> {
        await this.confirmBtn.click();
    }

    async clickPromptBtn(): Promise<void> {
        await this.promptBtn.click();
    }
    async clickAlertsmenu(): Promise<void> {
        await this.alertsMenu.click();
    }
}