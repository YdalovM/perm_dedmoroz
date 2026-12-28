const { handleOrderRequest } = require('../lib/handle-order')

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string' && req.body.trim()) {
    try {
      return JSON.parse(req.body)
    } catch {
      return {}
    }
  }
  return {}
}

module.exports = async function handler(req, res) {
  const result = await handleOrderRequest({
    method: req.method,
    origin: req.headers.origin,
    body: readBody(req),
  })

  Object.entries(result.headers).forEach(([key, value]) => {
    res.setHeader(key, value)
  })
  res.status(result.status).send(result.body)
}
