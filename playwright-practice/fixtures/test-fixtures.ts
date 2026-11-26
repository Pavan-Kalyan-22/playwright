
import { test as base } from '@playwright/test';

export const test = base.extend({

    page: async ({ page }, use) => {

        // Automatically open the application before each test
        await page.goto('/');

        await use(page);
    }

});

export { expect } from '@playwright/test';
