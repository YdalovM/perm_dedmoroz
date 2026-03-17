const fs = require('fs')
const path = require('path')

console.log('🔍 Проверяем готовность к деплою...\n')

// Проверяем необходимые файлы
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'nest-cli.json',
  '.env',
  'src/main.ts',
  'src/app.module.ts',
]

let allGood = true

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`)
  } else {
    console.log(`❌ ${file} - ОТСУТСТВУЕТ`)
    allGood = false
  }
})

// Проверяем папки
const requiredDirs = ['src', 'uploads', 'dist']

requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ ${dir}/`)
  } else {
    console.log(`❌ ${dir}/ - ОТСУТСТВУЕТ`)
    allGood = false
  }
})

// Проверяем package.json
try {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  console.log(`\n📦 Проект: ${pkg.name} v${pkg.version}`)
  console.log(`🚀 Команда запуска: ${pkg.scripts['start:prod']}`)
} catch (e) {
  console.log('❌ Ошибка чтения package.json')
  allGood = false
}

console.log('\n' + '='.repeat(50))

if (allGood) {
  console.log('🎉 ВСЕ ГОТОВО К ДЕПЛОЮ!')
  console.log('\n📋 Варианты деплоя:')
  console.log('1. Railway: https://railway.app (рекомендуется)')
  console.log('2. Render: https://render.com')
  console.log('3. Heroku: https://heroku.com')
  console.log('\n💡 Просто загрузи папку api/ на любой из сервисов')
} else {
  console.log('❌ ЕСТЬ ПРОБЛЕМЫ - исправь их перед деплоем')
}

console.log('\n🔗 После деплоя обнови FRONTEND_URL в .env')
console.log('🔗 И добавь URL API в фронтенд')
