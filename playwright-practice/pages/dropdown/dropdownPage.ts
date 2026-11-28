import { Page, Locator } from '@playwright/test';

export class dropdownPage {
    readonly page: Page;
    readonly dropDownMenu: Locator;
    readonly dropDown: Locator;
    readonly CustomdropDownMenu: Locator;
    readonly CustomDropDown: Locator;
    readonly dropdownOption: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dropDownMenu = page.getByRole('link', {
            name: 'Dropdown',
            exact: true,


        });

        this.dropDown = page.locator('#dropdown');
        this.CustomDropDown = page.locator('#fruit-combo');
        this.dropdownOption = page.locator('#fruit-orange');



        this.CustomdropDownMenu = page.getByRole('link', {
            name: 'Custom Dropdown',
            exact: true,
        });

    }


    async clickdropDownMenu(): Promise<void> {
        await this.dropDownMenu.click();
    }
    async clickcustomdropDownMenu(): Promise<void> {
        await this.CustomdropDownMenu.click();
    }
    async clickcustomdropDown(): Promise<void> {
        await this.CustomDropDown.click();
    }
    async clickCustomOption(): Promise<void> {
        await this.dropdownOption.click();
    }
    async clickdropDown(): Promise<void> {
        await this.dropDown.click();
    }

    async selectOption1(): Promise<void> {
        await this.dropDown.selectOption('1');

    }

    async goBackToPreviousPage(): Promise<void> {
        await this.page.goBack();
    }

}
