/**
 * Собирает public/favicon.ico (PNG внутри ICO) из public/duet_logo.png — для /favicon.ico и поисковиков.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const logoPath = path.join(root, 'public', 'duet_logo.png')
const outPath = path.join(root, 'public', 'favicon.ico')

function pngToIco(pngBuffer, size) {
  const width = size
  const height = size
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)

  const entry = Buffer.alloc(16)
  entry.writeUInt8(width, 0)
  entry.writeUInt8(height, 1)
  entry.writeUInt8(0, 2)
  entry.writeUInt8(0, 3)
  entry.writeUInt16LE(1, 4)
  entry.writeUInt16LE(32, 6)
  entry.writeUInt32LE(pngBuffer.length, 8)
  entry.writeUInt32LE(6 + 16, 12)

  return Buffer.concat([header, entry, pngBuffer])
}

async function main() {
  if (!fs.existsSync(logoPath)) {
    console.warn('[generate-favicon] Нет public/duet_logo.png — пропуск.')
    return
  }

  const size = 48
  const pngBuffer = await sharp(logoPath)
    .resize(size, size, { fit: 'cover' })
    .png()
    .toBuffer()

  fs.writeFileSync(outPath, pngToIco(pngBuffer, size))
  console.log('[generate-favicon]', path.relative(root, outPath))
}

main().catch((err) => {
  console.error('[generate-favicon]', err)
  process.exit(1)
})
