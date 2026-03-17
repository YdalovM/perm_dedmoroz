#!/usr/bin/env node

/**
 * Project health check script
 */

const fs = require('fs')
const { execSync } = require('child_process')

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function checkFile(filePath, description) {
  const exists = fs.existsSync(filePath)
  log(`${exists ? '✅' : '❌'} ${description}: ${filePath}`, exists ? 'green' : 'red')
  return exists
}

function runCommand(command, description) {
  try {
    execSync(command, { stdio: 'pipe' })
    log(`✅ ${description}`, 'green')
    return true
  } catch {
    log(`❌ ${description}`, 'red')
    return false
  }
}

function main() {
  log('\n🔍 Проверка состояния проекта...\n', 'blue')

  let score = 0
  const totalChecks = 15

  // Configuration files
  score += checkFile('package.json', 'Package.json') ? 1 : 0
  score += checkFile('tsconfig.json', 'TypeScript config') ? 1 : 0
  score += checkFile('tailwind.config.ts', 'Tailwind config') ? 1 : 0
  score += checkFile('next.config.ts', 'Next.js config') ? 1 : 0
  score += checkFile('vitest.config.ts', 'Vitest config') ? 1 : 0

  // Essential files
  score += checkFile('README.md', 'Documentation') ? 1 : 0
  score += checkFile('.env.example', 'Environment example') ? 1 : 0
  score += checkFile('.gitignore', 'Git ignore') ? 1 : 0

  // Code quality
  score += checkFile('eslint.config.mjs', 'ESLint config') ? 1 : 0
  score += checkFile('.prettierrc', 'Prettier config') ? 1 : 0
  score += checkFile('.husky/pre-commit', 'Git hooks') ? 1 : 0

  // CI/CD
  score += checkFile('.github/workflows/ci.yml', 'GitHub Actions') ? 1 : 0
  score += checkFile('lighthouserc.js', 'Lighthouse CI') ? 1 : 0

  // Tests
  score += checkFile('__tests__', 'Test directory') ? 1 : 0
  score += checkFile('vitest.setup.ts', 'Test setup') ? 1 : 0

  log('\n🧪 Запуск проверок...\n', 'blue')

  // Run checks
  const typeCheck = runCommand('npm run type-check', 'Type checking')
  const lintCheck = runCommand('npm run lint:check', 'Linting')
  const formatCheck = runCommand('npm run format:check', 'Code formatting')

  log('\n📊 Результаты:\n', 'blue')

  const percentage = Math.round((score / totalChecks) * 100)
  log(
    `Конфигурация: ${score}/${totalChecks} (${percentage}%)`,
    percentage >= 80 ? 'green' : 'yellow'
  )

  const allChecksPassed = typeCheck && lintCheck && formatCheck
  log(
    `Качество кода: ${allChecksPassed ? 'Отлично' : 'Требует внимания'}`,
    allChecksPassed ? 'green' : 'yellow'
  )

  if (percentage >= 90 && allChecksPassed) {
    log('\n🎉 Проект в отличном состоянии!', 'green')
  } else if (percentage >= 70) {
    log('\n⚠️  Проект в хорошем состоянии, но есть что улучшить', 'yellow')
  } else {
    log('\n🚨 Проект требует доработки', 'red')
  }

  log('\n💡 Рекомендации:', 'blue')
  log('- Запустите `npm install` для установки зависимостей')
  log('- Выполните `npm run test` для проверки тестов')
  log('- Используйте `npm run dev` для запуска в режиме разработки')
  log('- Проверьте `npm run build` перед деплоем\n')
}

main()
