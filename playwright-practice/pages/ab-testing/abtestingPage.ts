import { Page, Locator } from '@playwright/test';

export class abtestingPage {

    readonly page: Page;
    readonly abTestingLink: Locator;
    readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.abTestingLink = page.getByRole('link', {
            name: 'A/B Testing',
            exact: true,
        });

        this.heading = page.getByRole('heading', {
            level: 3,
        });
    }

    async clickABTestingLink(): Promise<void> {
        await this.abTestingLink.click();
    }
}