// node scripts/materials/scrape-antd1.cjs
// ant-design-vue 1.x has no Markdown docs in a tagged tree: reads the intro
// and the API tables of 1x.antdv.com into <docs>/antd1/<component>.md
// (Chinese, `/components/<name>-cn/`) and <docs>/antd1/en/<component>.md
// (English, `/components/<name>/`).
const { chromium } = require('@playwright/test')
const { writeFileSync, mkdirSync } = require('node:fs')
const { join } = require('node:path')
const { DOCS } = require('./paths.cjs')

const SITE = 'https://1x.antdv.com'
const out = join(DOCS, 'antd1')
;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.goto(`${SITE}/components/button-cn/`, {
    waitUntil: 'networkidle',
    timeout: 120000,
  })
  await page.waitForSelector('table', { timeout: 60000 })
  const links = await page.evaluate(() => [
    ...new Set(
      [...document.querySelectorAll('a[href*="/components/"]')]
        .map((a) => a.getAttribute('href'))
        .filter((h) => /\/components\/[\w-]+-cn\/?$/.test(h)),
    ),
  ])
  mkdirSync(join(out, 'en'), { recursive: true })
  const done = { zh: [], en: [] }
  for (const href of links) {
    const name = href.match(/components\/([\w-]+)-cn/)[1]
    const targets = [
      ['zh', `${SITE}/components/${name}-cn/`, join(out, `${name}.md`)],
      ['en', `${SITE}/components/${name}/`, join(out, 'en', `${name}.md`)],
    ]
    for (const [locale, url, file] of targets) {
      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
        await page.waitForSelector('h1', { timeout: 30000 })
        await page.waitForTimeout(500)
        const md = await page.evaluate(() => {
          const root =
            document.querySelector('.markdown')?.parentElement || document.body
          const out = []
          const text = (el) => el.innerText.replace(/\s+/g, ' ').trim()
          const cell = (el) => text(el).replace(/\|/g, '\\|')
          for (const el of root.querySelectorAll('h1, h2, h3, h4, table')) {
            if (el.closest('.code-box')) continue
            if (el.tagName === 'TABLE') {
              const rows = [...el.querySelectorAll('tr')].map((tr) =>
                [...tr.children].map(cell),
              )
              if (!rows.length) continue
              out.push(
                '| ' + rows[0].join(' | ') + ' |',
                '| ' + rows[0].map(() => '---').join(' | ') + ' |',
              )
              for (const r of rows.slice(1))
                out.push('| ' + r.join(' | ') + ' |')
              out.push('')
            } else {
              out.push(
                '#'.repeat(Number(el.tagName[1])) +
                  ' ' +
                  text(el).replace(/#\s*$/, '').trim(),
                '',
              )
              // the intro: the paragraphs right after the title
              if (el.tagName === 'H1') {
                const intro = []
                let next = el.nextElementSibling
                for (; next?.tagName === 'P'; next = next.nextElementSibling)
                  if (text(next)) intro.push(text(next))
                if (intro.length) out.push(intro.join(' '), '')
              }
            }
          }
          return out.join('\n')
        })
        writeFileSync(file, md)
        done[locale].push(name)
      } catch (e) {
        console.error('failed', locale, name, e.message.split('\n')[0])
      }
    }
  }
  console.log(
    JSON.stringify({
      links: links.length,
      zh: done.zh.length,
      en: done.en.length,
    }),
  )
  await browser.close()
})()
