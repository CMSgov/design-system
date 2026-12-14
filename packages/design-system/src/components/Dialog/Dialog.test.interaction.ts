import { expect, test } from '@playwright/test';
import {
  describeByTheme,
  expectScreenshot,
  sleep,
  storyUrl,
} from '../../../../../tests/browser/interactionHelpers';

describeByTheme((theme) => {
  test('Dialog open', async ({ page }) => {
    await page.goto(storyUrl('components-dialog--default', theme));
    const elem = page.getByRole('button');
    await elem.click();
    await sleep(100);
    await expectScreenshot(page, `dialog--open--${theme}.png`);
  });
});

// Initial focus doesn't depend on the theme, so this runs once per browser rather than per theme.
test('Dialog open moves focus to the close button', async ({ page }) => {
  await page.goto(storyUrl('components-dialog--default'));
  await page.getByRole('button', { name: 'Click to show modal' }).click();
  await expect(page.getByRole('button', { name: 'Close modal dialog' })).toBeFocused();
});
