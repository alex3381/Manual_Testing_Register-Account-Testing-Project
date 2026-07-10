import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const sourceRoot = 'test-results';
const destination = 'docs/videos';
mkdirSync(destination, { recursive: true });

const mappings = [
  ['register-happy-path-and-account-creation', '01-register-happy-path.webm'],
  ['register-validation-coverage', '02-register-validation.webm'],
  ['login-happy-path-and-logout-protection', '03-login-happy-path.webm'],
  ['login-validation-navigation-and-password-masking', '04-login-validation.webm']
];

function walk(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const videos = walk(sourceRoot).filter((path) => path.endsWith('video.webm'));
let copied = 0;

for (const path of videos) {
  const normalised = path.toLowerCase().replaceAll(' ', '-');
  const mapping = mappings.find(([fragment]) => normalised.includes(fragment));
  if (!mapping) continue;
  copyFileSync(path, join(destination, mapping[1]));
  console.log(`Copied ${path} -> ${join(destination, mapping[1])}`);
  copied += 1;
}

if (copied === 0) {
  console.error('No matching Playwright videos were found. Run the tests first.');
  process.exitCode = 1;
}
