
import { test, expect } from '../../playwright-practice/fixtures/test-fixtures';
import AxeBuilder from '@axe-core/playwright';
import { accessibilityPage } from '../../playwright-practice/pages/accessibility/accessibilityPage'

test.describe('Accessibility Testing', () => {

    test('TC01 - Verify accessibility violations on original page', async ({ page }) => {

        const accessibilitypage = new accessibilityPage(page);

        await accessibilitypage.clickAccessibilityMenu();

        // Run accessibility scan
        const results = await new AxeBuilder({ page }).analyze();

        // Get the IDs of detected violations
        const violationIds = results.violations.map(violation => violation.id);

        console.log('Original page violations:', violationIds);

        // Expected accessibility issues
        const expectedViolations = [
            'image-alt',
            'label',
            'select-name',
            'button-name',
            'link-name',
            // 'color-contrast',
            'aria-roles',
            'heading-order'
        ];

        // Verify that all expected violations are detected
        expect(violationIds).toEqual(
            expect.arrayContaining(expectedViolations)
        );
    });


    test('TC02 - Verify accessibility on fixed page', async ({ page }) => {

        const accessibilitypage = new accessibilityPage(page);

        await accessibilitypage.clickAccessibilityMenu();


        await accessibilitypage.clickAccessibilityFixed();

        // Run accessibility scan
        const results = await new AxeBuilder({ page }).analyze();

        console.log('Fixed page violations:', results.violations);

        // Verify no accessibility violations are detected
        const violationIds = results.violations.map(v => v.id);

        expect(violationIds).toEqual(expect.arrayContaining([
            'page-has-heading-one',
            'region'
        ]))



    })

})

