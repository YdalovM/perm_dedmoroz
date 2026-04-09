/**
 * Опционально: JPEG/PNG в public/album → WebP (до сборки).
 * Если в album только .webp — шаг ничего не делает (тишина в логах).
 * Ручной запуск: yarn optimize-images
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const albumDir = path.join(__dirname, '..', 'public', 'album')
const MAX_WIDTH = 1600
const SOURCE_RE = /\.(jpe?g|png)$/i

async function main() {
  if (!fs.existsSync(albumDir)) {
    console.warn('[optimize-images] Нет папки public/album — пропуск.')
    return
  }

  const files = fs.readdirSync(albumDir).filter((f) => SOURCE_RE.test(f))
  if (files.length === 0) {
    return
  }

  for (const file of files) {
    const base = file.replace(SOURCE_RE, '')
    const inputPath = path.join(albumDir, file)
    const outputPath = path.join(albumDir, `${base}.webp`)

    await sharp(inputPath)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outputPath)

    console.log('[optimize-images]', path.relative(path.join(__dirname, '..'), outputPath))
  }
}

main().catch((err) => {
  console.error('[optimize-images]', err)
  process.exit(1)
})
