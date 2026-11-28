import { Page, Locator } from '@playwright/test';

export class dropdownPage {
    readonly page: Page;
    readonly dropDownMenu: Locator;
    readonly dropDown: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dropDownMenu = page.getByRole('link', {
            name: 'Dropdown',
            exact: true,


        });

        this.dropDown = page.locator('#dropdown');

    }


    async clickdropDownMenu(): Promise<void> {
        await this.dropDownMenu.click();
    }
    async clickdropDown(): Promise<void> {
        await this.dropDown.click();
    }

    async selectOption1(): Promise<void> {
        await this.dropDown.selectOption('1');

    }

}
