import { Page, Locator } from '@playwright/test';

export class checkBoxesPage {
    readonly page: Page;
    readonly checkBoxMenu: Locator;
    readonly checkBox1: Locator;
    readonly checkBox2: Locator;

    constructor(page: Page) {

        this.page = page;

        this.checkBoxMenu = page.getByRole('link', {
            name: 'Checkboxes',
            exact: true,
        });

        this.checkBox1 = page.getByRole('checkbox').nth(0);

        this.checkBox2 = page.getByRole('checkbox').nth(1);
    }

    async clickCheckBoxMenu(): Promise<void> {
        await this.checkBoxMenu.click();
    }

    async clickCheckBox1(): Promise<void> {
        await this.checkBox1.check();
    }

    async clickCheckBox2(): Promise<void> {
        await this.checkBox2.uncheck();
    }
}