import { Page, Locator } from '@playwright/test';

export class dynamicLoading {
    readonly page: Page;
    readonly dynamicLoadingMenu: Locator;
    readonly example1: Locator;
    readonly example1txt: Locator;
    readonly example2txt: Locator;
    readonly example2: Locator;
    readonly example1Start: Locator;

    readonly example2Start: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dynamicLoadingMenu = page.getByRole('link', {
            name: 'Dynamic Loading',
            exact: true,
        });

        this.example1 = page.getByRole('link', {
            name: 'Example 1: Element on page that is hidden',
            exact: true,
        });

        this.example1Start = page.getByRole('button', {
            name: 'Start',
            exact: true,
        });
        this.example1txt = page.locator('#finish');
        this.example2 = page.getByRole('link', {
            name: 'Example 2: Element rendered after the fact',
            exact: true,
        });

        this.example2Start = page.getByRole('button', {
            name: 'Start',
            exact: true,
        }); this.example2txt = page.locator('#finish');
    }
    async clickmenu(): Promise<void> {
        await this.dynamicLoadingMenu.click();
    }
    async clickexample1(): Promise<void> {
        await this.example1.click();
    }
    async clickexample1Start(): Promise<void> {
        await this.example1Start.click();
    }
    async clickexample2(): Promise<void> {
        await this.example2.click();
    }
    async clickexample2Start(): Promise<void> {
        await this.example2Start.click();
    }
    async goBackToPreviousPage(): Promise<void> {
        await this.page.goBack();
    }
}

