import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { handleOrderRequest } = require('./lib/handle-order.js')

const rootDir = dirname(fileURLToPath(import.meta.url))
const envPath = join(rootDir, '..', 'api', '.env')

for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.startsWith('#')) continue
  const eq = trimmed.indexOf('=')
  if (eq === -1) continue
  const key = trimmed.slice(0, eq).trim()
  const value = trimmed.slice(eq + 1).trim()
  if (!(key in process.env)) process.env[key] = value
}

const port = Number(process.env.ORDER_API_PORT || 3001)

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  if (url.pathname !== '/api/orders') {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify({ ok: false, error: 'Не найдено' }))
    return
  }

  try {
    const body = req.method === 'POST' ? await readJson(req) : {}
    const result = await handleOrderRequest({
      method: req.method,
      origin: req.headers.origin,
      body,
    })
    res.writeHead(result.status, result.headers)
    res.end(result.body)
  } catch {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify({ ok: false, error: 'Некорректный запрос' }))
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Order API: http://127.0.0.1:${port}/api/orders`)
})
