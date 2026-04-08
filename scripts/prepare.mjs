/**
 * Husky не нужен в CI/деплое (нет git или HUSKY=0).
 * Локально: есть .git и git в PATH — ставим хуки как обычно.
 */
import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'

if (process.env.HUSKY === '0' || process.env.CI === 'true') {
  process.exit(0)
}

if (!existsSync(path.join(process.cwd(), '.git'))) {
  process.exit(0)
}

const git = spawnSync('git', ['--version'], { stdio: 'ignore' })
if (git.status !== 0) {
  console.log('[prepare] git недоступен — husky пропущен (норма для деплоя)')
  process.exit(0)
}

const huskyBin = path.join(process.cwd(), 'node_modules', 'husky', 'bin.js')
if (!existsSync(huskyBin)) {
  process.exit(0)
}

const r = spawnSync(process.execPath, [huskyBin], { stdio: 'inherit' })
process.exit(r.status ?? 0)
