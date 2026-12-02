import { copyFile, readFile, writeFile } from 'node:fs/promises'

// Keep the previously published account deletion URL reachable on static hosting.
await copyFile(new URL('../dist/index.html', import.meta.url), new URL('../dist/account-deletion.html', import.meta.url))
// Publish the unchanged policy document as an accessible, script-free permalink.
const source = await readFile(new URL('../../index.html', import.meta.url), 'utf8')
const policy = source.replace('href="index.html" aria-current="page"', 'href="privacy.html" aria-current="page"')
await writeFile(new URL('../dist/privacy.html', import.meta.url), policy)
const originalStyles = await readFile(new URL('../../style.css', import.meta.url), 'utf8')
const fontStyles = [['regular', 400], ['medium', 500], ['semibold', 600], ['bold', 700]]
  .map(([name, weight]) => `@font-face{font-family:Pretendard;src:url('./assets/pretendard-${name}.ttf') format('truetype');font-weight:${weight};font-display:swap;}`)
  .join('\n')
await writeFile(new URL('../dist/style.css', import.meta.url), `${fontStyles}\n${originalStyles}\nbody{font-family:Pretendard,sans-serif;}`)
await writeFile(new URL('../dist/.nojekyll', import.meta.url), '')
