// Standalone pagefind step. Formerly an astro:build:done hook in astro.config.mjs;
// running it here lets postbuild.mjs overlap it with the other postbuild work.
import { execFileSync } from 'node:child_process'

execFileSync('pnpm', ['exec', 'pagefind', '--site', 'dist/client', '--glob', 'posts/**/*.html'], {
  stdio: 'inherit',
})
