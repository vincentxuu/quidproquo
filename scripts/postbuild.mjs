// Run independent postbuild work concurrently. These tasks all read the
// completed dist/client tree; pagefind writes pagefind/, og-images writes og/,
// and create-cron-entry only touches dist/server + dist/cron-entry.js.
import { spawn } from 'node:child_process'

const tasks = [
  ['check-rendered-posts', 'scripts/check-rendered-posts.mjs'],
  ['create-cron-entry', 'scripts/create-cron-entry.mjs'],
  ['og-images', 'scripts/generate-og-images.mjs'],
  ['pagefind', 'scripts/run-pagefind.mjs'],
];

const results = await Promise.all(tasks.map(([name, file]) => new Promise((resolve) => {
  const child = spawn(process.execPath, [file], { stdio: 'inherit' });
  child.on('exit', code => resolve({ name, code: code ?? 1 }));
  child.on('error', () => resolve({ name, code: 1 }));
})));

const failed = results.filter(({ code }) => code !== 0);
if (failed.length > 0) {
  console.error(`[postbuild] failed: ${failed.map(({ name }) => name).join(', ')}`);
  process.exit(1);
}
console.log('[postbuild] all postbuild tasks succeeded');
