import { expect, Page, test } from '@playwright/test';

// CMSDS-4750 spike: Playwright's mismatch text is "<count> pixels (ratio …) are different.",
// preceded by "Expected an image Wpx by Hpx, received Wpx by Hpx." when the sizes differ.
const PIXEL_COUNT = /(\d+) pixels \(ratio/;
const SIZE_MISMATCH = /Expected an image (\d+)px by (\d+)px, received (\d+)px by (\d+)px/;
// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-9;]*m/g;

export async function expectScreenshot(page: Page, filename: string, options: any = {}) {
  try {
    await expect(page).toHaveScreenshot(filename, {
      fullPage: true,
      // CMSDS-4750 spike: zero tolerance, to measure every differing pixel.
      maxDiffPixels: 0,
      ...options,
    });
  } catch (error) {
    // CMSDS-4750 spike, measure-only: log the mismatch and let the test pass, so later CI
    // stages still run and retries don't triple the runtime. Any other error still fails.
    // The call log after the verdict holds intermediate stabilization frames, whose sizes and
    // counts are not the final comparison.
    const message = String((error as Error)?.message ?? error)
      .replace(ANSI, '')
      .split('\nCall log:')[0];
    const count = message.match(PIXEL_COUNT);
    const size = message.match(SIZE_MISMATCH);
    if (!count && !size) throw error;

    const info = test.info();
    console.log(
      [
        'VRT-DIFF',
        info.project.name,
        info.titlePath.join(' > '),
        info.retry,
        count ? count[1] : '',
        size ? `${size[1]}x${size[2]}->${size[3]}x${size[4]}` : '',
      ].join('\t')
    );
  }
}
