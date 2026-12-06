const { existsSync, readdirSync, readFileSync } = require('node:fs')
const { join } = require('node:path')
const { parseLibrary } = require('./parse.cjs')
const { DOCS } = require('./paths.cjs')

/** Throws unless the cache has the docs of a library in both languages, parsed. */
function checkDocs(lib) {
  // antd1 takes its categories from the antd4 docs
  for (const docs of lib === 'antd1' ? ['antd4', lib] : [lib]) {
    const dir = join(DOCS, docs)
    const fail = (problem, ...scripts) => {
      throw new Error(
        `${docs}: ${problem}. Run:\n${scripts
          .map((script) => `  node scripts/materials/${script}`)
          .join('\n')}`,
      )
    }
    const fetchDocs = [
      docs === 'antd1' ? 'scrape-antd1.cjs' : `fetch-docs.cjs ${docs}`,
      `parse.cjs ${docs}`,
    ]
    const pages = existsSync(dir)
      ? readdirSync(dir)
          .filter((file) => file.endsWith('.md'))
          .map((file) => file.slice(0, -'.md'.length))
      : []
    if (!pages.length) fail(`no docs in ${dir}`, ...fetchDocs)

    // element-plus: English pages, the Chinese texts are those of its site
    const [language, other] =
      docs === 'element-plus'
        ? ['Chinese', (page) => join(dir, 'zh', `${page}.html`)]
        : ['English', (page) => join(dir, 'en', `${page}.md`)]
    const noEn = existsSync(join(dir, 'no-en.json'))
      ? JSON.parse(readFileSync(join(dir, 'no-en.json'), 'utf8'))
      : []
    const missing = pages.filter(
      (page) => !noEn.includes(page) && !existsSync(other(page)),
    )
    if (missing.length)
      fail(`no ${language} docs of ${missing.join(', ')}`, ...fetchDocs)

    const parsed = join(dir, 'parsed.json')
    if (
      !existsSync(parsed) ||
      readFileSync(parsed, 'utf8') !== parseLibrary(docs).parsed
    )
      fail('parsed.json is missing or out of date', `parse.cjs ${docs}`)
  }
}

module.exports = { checkDocs }
