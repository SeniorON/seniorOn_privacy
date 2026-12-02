import assert from 'node:assert/strict'
import { access, readFile, readdir } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const base = process.env.VITE_BASE_PATH || '/'
const html = await readFile(new URL('index.html', dist), 'utf8')
assert.equal(await readFile(new URL('account-deletion.html', dist), 'utf8'), html)
assert.match(await readFile(new URL('privacy.html', dist), 'utf8'), /article class="policy"/)
await access(new URL('style.css', dist))
await access(new URL('.nojekyll', dist))
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (!url.startsWith(base) || !url.includes('/assets/')) continue
  await access(new URL(url.slice(base.length), dist))
}
const assets = await readdir(new URL('assets/', dist))
const css = (await Promise.all(assets.filter(name => name.endsWith('.css')).map(name => readFile(new URL(`assets/${name}`, dist), 'utf8')))).join('\n')
assert.match(css, /font-family:Pretendard/)
assert.ok(css.includes(`${base}assets/pretendard-regular.ttf`))
for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  if (url.startsWith(base)) await access(new URL(url.slice(base.length), dist))
}
console.log('PASS: page aliases, policy, fonts, CSS assets and deployment base path')
