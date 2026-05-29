import fs from 'node:fs';

const sourceFile = 'src/PasswordStrengthChecker.astro';

const forbiddenPatterns = [
  'localStorage',
  'sessionStorage',
  'indexedDB',
  'document.cookie',
  'fetch(',
  'navigator.sendBeacon',
  'umami.track',
  'console.log',
];

if (!fs.existsSync(sourceFile)) {
  console.error(`Missing source file: ${sourceFile}`);
  process.exit(1);
}

const source = fs.readFileSync(sourceFile, 'utf8');

const matches = forbiddenPatterns.filter((pattern) => source.includes(pattern));

if (matches.length > 0) {
  console.error('Privacy check failed.');
  console.error('Forbidden patterns found:');
  for (const match of matches) {
    console.error(`- ${match}`);
  }
  process.exit(1);
}

console.log('Privacy check passed: no forbidden storage, network, cookie, beacon, analytics, or debug-log patterns found.');
