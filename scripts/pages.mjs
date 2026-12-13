import { copyFile, mkdir, readFile } from 'node:fs/promises'

// GitHub Pages обслуживает статические файлы. Для прямых ссылок создаём
// точки входа в React, включая все идентификаторы из текущего каталога.
const products = JSON.parse(await readFile('dist/products.json', 'utf8'))
const routes = ['catalog', 'favorites', 'cart', 'order', 'contacts']
for (const { id } of products) {
  if (!Number.isSafeInteger(id)) throw new Error('Некорректный идентификатор тура')
  routes.push(`catalog/${id}`)
}

for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true })
  await copyFile('dist/index.html', `dist/${route}/index.html`)
}
await copyFile('dist/index.html', 'dist/404.html')
