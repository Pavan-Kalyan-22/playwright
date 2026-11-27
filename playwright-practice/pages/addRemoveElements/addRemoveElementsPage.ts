import { Page, Locator } from '@playwright/test';

export class addRemoveElementsPage {
    readonly page: Page;
    readonly addRemoveBtn: Locator;
    readonly addElementBtn: Locator;
    readonly deleteBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addRemoveBtn = page.getByRole('link', {
            name: 'Add/Remove Elements',
            exact: true
        });

        this.addElementBtn = page.getByRole('button', {
            name: 'Add Element',
            exact: true
        });
        this.deleteBtn = page.locator('#elements').getByRole('button', {
            name: 'Delete',
            exact: true
        });




    }

    async clickAddRemoveBtn(): Promise<void> {
        await this.addRemoveBtn.click();
    }

    async clickAddElementBtn(): Promise<void> {
        await this.addElementBtn.click();
    }

    async clickDeleteBtn(): Promise<void> {
        await this.deleteBtn.click();
    }
}