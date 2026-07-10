import { mkdirSync } from 'node:fs';

mkdirSync('docs/images/automation', { recursive: true });

export async function captureEvidence(page, filename, masks = []) {
  await page.screenshot({
    path: `docs/images/automation/${filename}`,
    fullPage: true,
    animations: 'disabled',
    mask: masks
  });
}
