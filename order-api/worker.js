const EVENT_TYPE_LABELS = {
  birthday: 'День рождения',
  'new-year': 'Новогодняя программа',
  corporate: 'Корпоратив',
  maslenitsa: 'Масленица',
  graduation: 'Выпускной',
  other: 'Другое',
}

const ALLOWED_ORIGINS = new Set([
  'https://prazdnikiperm.ru',
  'https://www.prazdnikiperm.ru',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
])

function cleanEnvValue(value) {
  if (value == null) return ''
  let next = String(value).trim()
  while (
    (next.startsWith('"') && next.endsWith('"')) ||
    (next.startsWith("'") && next.endsWith("'"))
  ) {
    next = next.slice(1, -1).trim()
  }
  return next
}

function corsHeaders(origin) {
  const allowed = origin && (ALLOWED_ORIGINS.has(origin) || /^http:\/\/localhost:\d+$/.test(origin))
  return {
    'Access-Control-Allow-Origin': allowed ? origin : 'https://prazdnikiperm.ru',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  }
}

function readString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function parseOrder(body) {
  const clientName = readString(body.clientName)
  const clientPhone = readString(body.clientPhone)
  const eventDate = readString(body.eventDate)
  const eventTime = readString(body.eventTime)
  const eventAddress = readString(body.eventAddress)
  const eventType = readString(body.eventType)
  const specialRequests = readString(body.specialRequests)
  const guestCount = Number(body.guestCount)

  if (!clientName || clientPhone.length < 5 || !eventDate || !eventTime || !eventAddress) {
    return { error: 'Заполните обязательные поля' }
  }
  if (!EVENT_TYPE_LABELS[eventType]) {
    return { error: 'Некорректный тип мероприятия' }
  }
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 100) {
    return { error: 'Некорректное количество гостей' }
  }

  return {
    order: {
      clientName,
      clientPhone,
      eventDate,
      eventTime,
      eventAddress,
      eventType,
      guestCount,
      specialRequests,
    },
  }
}

function formatEventDate(value) {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('ru-RU')
}

function buildMessage(order) {
  return [
    'Новая заявка с сайта!',
    '',
    `Имя: ${order.clientName}`,
    `Телефон: ${order.clientPhone}`,
    `Тип: ${EVENT_TYPE_LABELS[order.eventType]}`,
    `Дата: ${formatEventDate(order.eventDate)} в ${order.eventTime}`,
    `Адрес: ${order.eventAddress}`,
    `Гостей: ${order.guestCount}`,
    order.specialRequests ? `Пожелания: ${order.specialRequests}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

async function postMaxMessage(url, token, text) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  })
  const bodyText = await response.text()
  return { ok: response.ok, status: response.status, bodyText }
}

async function sendMaxNotification(order, env) {
  const token = cleanEnvValue(env.MAX_BOT_TOKEN).replace(/^bearer\s+/i, '')
  const chatId = cleanEnvValue(env.MAX_CHAT_ID)

  if (!token || !chatId) {
    throw new Error('MAX_BOT_TOKEN или MAX_CHAT_ID не заданы')
  }
  if (!/^-?\d+$/.test(chatId)) {
    throw new Error('MAX_CHAT_ID должен быть числом')
  }

  const text = buildMessage(order)
  const query = `chat_id=${encodeURIComponent(chatId)}`
  const hosts = ['https://platform-api2.max.ru', 'https://platform-api.max.ru']

  let lastError = 'Max API недоступен'
  for (const host of hosts) {
    try {
      const result = await postMaxMessage(`${host}/messages?${query}`, token, text)
      if (result.ok) return
      lastError = `Max API ${result.status}: ${result.bodyText.slice(0, 200)}`
    } catch (error) {
      lastError = error instanceof Error ? error.message : 'Ошибка сети Max'
    }
  }

  throw new Error(lastError)
}

async function handleOrderRequest({ method, origin, body, env }) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    ...corsHeaders(origin),
  }

  if (method === 'OPTIONS') {
    return { status: 204, headers, body: '' }
  }

  if (method !== 'POST') {
    return {
      status: 405,
      headers,
      body: JSON.stringify({ ok: false, error: 'Метод не поддерживается' }),
    }
  }

  const parsed = parseOrder(body && typeof body === 'object' ? body : {})
  if (parsed.error) {
    return {
      status: 400,
      headers,
      body: JSON.stringify({ ok: false, error: parsed.error }),
    }
  }

  try {
    await sendMaxNotification(parsed.order, env)
    return {
      status: 201,
      headers,
      body: JSON.stringify({ ok: true }),
    }
  } catch (error) {
    console.error('order notify failed', error)
    return {
      status: 502,
      headers,
      body: JSON.stringify({ ok: false, error: 'Не удалось отправить заявку' }),
    }
  }
}

export default {
  async fetch(request, env) {
    let body = {}
    if (request.method === 'POST') {
      try {
        body = await request.json()
      } catch {
        body = {}
      }
    }

    const result = await handleOrderRequest({
      method: request.method,
      origin: request.headers.get('Origin'),
      body,
      env,
    })

    return new Response(result.body, {
      status: result.status,
      headers: result.headers,
    })
  },
}
