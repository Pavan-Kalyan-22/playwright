import { Page, Locator } from '@playwright/test';

export class accessibilityPage {
    readonly page: Page;
    readonly accessibilityMenu: Locator;
    readonly accessibilityFixed: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accessibilityMenu = page.getByRole('link', {
            name: 'Accessibility Issues',
            exact: true,
        });

        this.accessibilityFixed = page.getByRole('link', {
            name: 'Show the fixed page',
            exact: true
        });


    }

    async clickAccessibilityMenu(): Promise<void> {
        await this.accessibilityMenu.click();
    }
    async clickAccessibilityFixed(): Promise<void> {
        await this.accessibilityFixed.click();
    }
}