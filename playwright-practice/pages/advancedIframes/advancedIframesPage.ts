
import { Page, Locator } from '@playwright/test';

export class advancedIframesPage {

    readonly page: Page;
    readonly iframesMenu: Locator;
    readonly sandboxedBtn: Locator;
    readonly sandboxMsgText: Locator;
    readonly srcdocTextField: Locator;
    readonly shadowIframeBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        this.iframesMenu = page.getByRole('link', {
            name: 'Advanced Iframes',
            exact: true,
        });

        // Button inside sandboxed iframe
        this.sandboxedBtn = page
            .frameLocator('#sandboxed-frame')
            .locator('#send-message');

        // Message displayed in parent page
        this.sandboxMsgText = page.locator('#message-log');

        // Input inside srcdoc iframe
        this.srcdocTextField = page
            .frameLocator('#srcdoc-frame')
            .locator('#srcdoc-input');

        this.shadowIframeBtn = page.frameLocator('#shadow-frame').locator('#send-message');

    }

    async clickIframesMenu(): Promise<void> {
        await this.iframesMenu.click();
    }

    async clickSandBoxedBtn(): Promise<void> {
        await this.sandboxedBtn.click();
    }


    async enterValuesrcdocTextField(): Promise<void> {
        await this.srcdocTextField.fill('Hello');
    }

    async clickshadowframe(): Promise<void> {
        await this.shadowIframeBtn.click();
    }
}
