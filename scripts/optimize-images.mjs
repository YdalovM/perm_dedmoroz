/**
 * Генерирует WebP из JPEG в public/album (до сборки).
 * Исходники .jpg не трогает; при изменении фото перезапустите: yarn optimize-images
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const albumDir = path.join(__dirname, '..', 'public', 'album')
const MAX_WIDTH = 1600

async function main() {
  if (!fs.existsSync(albumDir)) {
    console.warn('[optimize-images] Нет папки public/album — пропуск.')
    return
  }

  const files = fs.readdirSync(albumDir).filter((f) => /\.jpe?g$/i.test(f))
  if (files.length === 0) {
    console.warn('[optimize-images] В album нет .jpg — пропуск.')
    return
  }

  for (const file of files) {
    const base = file.replace(/\.jpe?g$/i, '')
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
