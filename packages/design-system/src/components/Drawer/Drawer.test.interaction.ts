import { expect, test } from '@playwright/test';
import {
  describeByTheme,
  expectScreenshot,
  sleep,
  storyUrl,
} from '../../../../../tests/browser/interactionHelpers';

describeByTheme((theme) => {
  test('Drawer open', async ({ page }) => {
    await page.goto(storyUrl('components-drawer--default', theme));
    const elem = page.getByRole('button');
    await elem.click();
    // Work what might be a Playwright bug. Animations are supposed to be disabled by
    // default when taking a screenshot, but it doesn't seem to be working for this
    // component. Animation takes 300ms.
    await sleep(320);
    await expectScreenshot(page, `drawer--open--${theme}.png`);
  });
});

// Initial focus doesn't depend on the theme, so this runs once per browser rather than per theme.
// The browser's dialog focusing steps pick the element, and browsers disagree: some focus the
// scrollable window div, others the close button. Assert only that focus is inside, not on, <dialog>.
test('Drawer open moves focus inside the drawer, not onto <dialog>', async ({ page }) => {
  await page.goto(storyUrl('components-drawer--default'));
  await page.getByRole('button', { name: 'Click to toggle drawer' }).click();
  await expect(page.locator('dialog:focus-within:not(:focus)')).toHaveCount(1);
});

// Guards the exact initial-focus target for each way a Drawer opens, so a change to the
// <dialog> element (such as its tabindex) can't move focus unnoticed. Browsers' dialog
// focusing steps disagree, so each expectation is per browser engine, recorded from runs:
// Chromium focuses the scrollable window div; Firefox and WebKit can focus the close button.
// Real Safari was seen focusing the window div in the default story, unlike Playwright's WebKit.
type FocusTarget = 'window' | 'closeButton';
const focusGuardCases: {
  name: string;
  url: string;
  expected: Record<'chromium' | 'firefox' | 'webkit', FocusTarget>;
}[] = [
  {
    name: 'default (show)',
    url: storyUrl('components-drawer--default'),
    expected: { chromium: 'window', firefox: 'closeButton', webkit: 'closeButton' },
  },
  {
    name: 'hasFocusTrap (showModal)',
    url: storyUrl('components-drawer--backdrop-click-exits'),
    expected: { chromium: 'window', firefox: 'closeButton', webkit: 'closeButton' },
  },
  {
    name: 'isFooterSticky (show)',
    url: `${storyUrl('components-drawer--default')}&args=isFooterSticky:true`,
    expected: { chromium: 'window', firefox: 'closeButton', webkit: 'window' },
  },
];

test.describe('Drawer initial focus guard', () => {
  for (const { name, url, expected } of focusGuardCases) {
    test(name, async ({ page, browserName }) => {
      await page.goto(url);
      await page.getByRole('button', { name: 'Click to toggle drawer' }).click();
      const target =
        expected[browserName] === 'window'
          ? page.locator('.ds-c-drawer__window')
          : page.getByRole('button', { name: 'Close help drawer' });
      await expect(target).toBeFocused();
    });
  }
});
