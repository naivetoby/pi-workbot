// @env node
import { resolve } from 'node:path'

export const ROOT = resolve(import.meta.dirname, '../..')
export const PI_CLI = resolve(ROOT, 'node_modules/@earendil-works/pi-coding-agent/dist/cli.js')
export const BRIDGE_BIN = resolve(ROOT, 'bin/pi-bridge')
export const WEB_COMMIT = 'ef517d7c86c6f2fbc66a901d6ff2f2215f905116'
export const WEB_DIR = resolve(ROOT, '.cache/pi-web')
