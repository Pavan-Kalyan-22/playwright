import { Page, Locator } from '@playwright/test';

export class radioBtnPage {
    readonly page: Page;
    readonly radioBtnMenu: Locator;
    readonly redRadio: Locator;
    readonly tennisRadio: Locator;

    constructor(page: Page) {
        this.page = page;

        this.radioBtnMenu = page.getByRole('link', {
            name: 'Radio Buttons',
            exact: true,
        });

        this.redRadio = page.locator('#red');
        this.tennisRadio = page.locator(
            'input[type="radio"][name="sport"][value="tennis"]'
        );
    }

    async clickradioBtnMenu(): Promise<void> {
        await this.radioBtnMenu.click();
    }

    async clickredRadio(): Promise<void> {
        await this.redRadio.check();
    }

    async clicktennisRadio(): Promise<void> {
        await this.tennisRadio.uncheck();
    }

}