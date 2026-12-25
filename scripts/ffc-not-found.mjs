#!/usr/bin/env node
// Publishes the charity's own "page not found" page (site-not-found.html) as
// 404.html. GitHub Pages serves that file at any address, so every link in it
// starts at the site root. The footer strip comes from the built home page.
// Usage (after next build): node scripts/ffc-not-found.mjs out
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = process.argv[2] || 'out'
const base = `/${(process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/^\/+|\/+$/g, '')}/`.replace(
  '//',
  '/'
)
const page = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'site-not-found.html'),
  'utf8'
)
const home = readFileSync(join(outDir, 'index.html'), 'utf8')
const strip = /<footer id="ffc-standard-footer"[\s\S]*(?=<\/body>)/.exec(home)
if (!strip) throw new Error('ffc-not-found: the home page has no Free For Charity footer')
// The page behind it is near black, so the grey links need a light strip. The
// strip's own colour matching would paint it near black again, so leave it out.
const footer = strip[0]
  .replace(/style="/, `style="background:#fff;font-family:'Poppins',Arial,sans-serif;`)
  .replace(/<script id="ffc-brand-match">[\s\S]*?<\/script>/, '')
const html = page
  .replace('</body>', () => `${footer}</body>`)
  .replace(
    /\b(href|src)=(["'])(?![a-z]+:|#|\/)(?:\.\/)?([^"']*)\2/g,
    (_, attr, quote, path) => `${attr}=${quote}${base}${path}${quote}`
  )
  .replace(/url\((["']?)\.\//g, (_, quote) => `url(${quote}${base}`)
for (const file of [join(outDir, '404.html'), join(outDir, '404', 'index.html')]) {
  if (existsSync(dirname(file))) writeFileSync(file, html)
}
