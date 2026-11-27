import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import { advancedIframesPage } from '../../playwright-practice/pages/advancedIframes/advancedIframesPage';

test('advancedIframes', async ({ page }) => {

    const advancedIframes = new advancedIframesPage(page);

    await advancedIframes.clickIframesMenu();

    await advancedIframes.clickSandBoxedBtn();

    await expect(advancedIframes.sandboxMsgText).toHaveText(
        'Message from the sandboxed frame: hello'
    );

    await advancedIframes.enterValuesrcdocTextField();

    await advancedIframes.clickshadowframe();

})