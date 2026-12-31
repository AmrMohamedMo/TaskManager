// Regenerates client/tailwind.config.js from the Stitch design export.
// Run from the repo root:  node client/scripts/generate-tailwind-config.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const designDir = join(root, 'docs', 'design');

const found = readdirSync(designDir, { recursive: true })
  .map(String)
  .find((p) => p.split(sep).slice(-2).join('/') === 'login/code.html');

if (!found) {
  console.error('Could not find login/code.html under docs/design');
  process.exit(1);
}

const html = readFileSync(join(designDir, found), 'utf8');
const block = html.match(/<script id="tailwind-config">([\s\S]*?)<\/script>/);

if (!block) {
  console.error(`No tailwind-config script found in ${found}`);
  process.exit(1);
}

const sandbox = {};
vm.runInNewContext(block[1], sandbox);
const designConfig = sandbox.tailwind?.config;

if (!designConfig) {
  console.error('The tailwind-config script did not define a config');
  process.exit(1);
}

const config = { content: ['./index.html', './src/**/*.{js,jsx}'], ...designConfig };

const output = `// Generated from the Stitch design export by scripts/generate-tailwind-config.mjs.
// Do not edit by hand: change the design, then re-run the script.
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

const config = ${JSON.stringify(config, null, 2)};

export default { ...config, plugins: [forms, containerQueries] };
`;

writeFileSync(join(root, 'client', 'tailwind.config.js'), output);
console.log(`Wrote client/tailwind.config.js from ${found}`);
