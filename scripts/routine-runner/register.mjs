// Loaded with `node --import` before the runner so src/lib modules importing cloudflare:workers load on Node.
import { register } from 'node:module'

register('./shim-hooks.mjs', import.meta.url)
