// Простой тест API
const http = require('http')

console.log('🚀 Тестируем API...')

// Функция для проверки доступности API
function testAPI() {
  const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/api/gallery',
    method: 'GET',
    timeout: 5000,
  }

  const req = http.request(options, res => {
    console.log(`✅ API отвечает! Статус: ${res.statusCode}`)
    console.log('🎯 API готов к работе')
    process.exit(0)
  })

  req.on('error', err => {
    console.log('❌ API не запущен или недоступен')
    console.log('💡 Запустите API командой: npm run start:dev')
    process.exit(1)
  })

  req.on('timeout', () => {
    console.log('⏰ Таймаут подключения к API')
    req.destroy()
    process.exit(1)
  })

  req.end()
}

testAPI()
