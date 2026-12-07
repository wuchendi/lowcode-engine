// node scripts/materials/parse.cjs [lib...]
// Parses the API tables of the fetched docs into <docs>/<lib>/parsed.json:
// [{ page, title, titleEn, introZh, introEn, sections: [{ heading, headingEn,
//   kind, rows: [{ name, desc, descEn, type, options, default }] }] }]
// The English texts come from the English docs (<lib>/en/<page>.md; the
// element-plus docs are English and get the Chinese texts from the site);
// what has no English counterpart is listed in <lib>/missing-en.json.
const {
  readFileSync,
  readdirSync,
  writeFileSync,
  existsSync,
} = require('node:fs')
const { join } = require('node:path')

const { DOCS: root, LIBS } = require('./paths.cjs')

function splitRow(line) {
  const cells = []
  let cur = ''
  let tick = false
  const s = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c === '\\' && s[i + 1] === '|') {
      cur += '|'
      i++
      continue
    }
    if (c === '`') tick = !tick
    if (c === '|' && !tick) {
      cells.push(cur.trim())
      cur = ''
      continue
    }
    cur += c
  }
  cells.push(cur.trim())
  return cells
}

const strip = (s) =>
  (s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\^\[([^\]]*)\]/g, '$1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/&nbsp;/g, ' ')
    .trim()

function kindOf(header, english) {
  const h = header.map((x) => strip(x).toLowerCase())
  const first = h[0] || ''
  if (/方法|method/.test(first)) return 'methods'
  if (/事件|event/.test(first)) return 'events'
  if (
    /插槽|slot/.test(first) ||
    (/^(name|名称)$/.test(first) &&
      h.length <= 3 &&
      !h.some((x) => /类型|type/.test(x)))
  )
    return 'slots'
  if (/参数|属性|^成员$|attribute|^name$|^prop|^property|^名称$/.test(first))
    return 'props'
  if (english && /^(param(eter)?|argument)s?$/.test(first)) return 'props'
  return null
}

/** Kind given by the section heading, `undefined` when it does not tell. */
function kindOfHeading(heading) {
  const h = heading.toLowerCase()
  if (
    /样式变量|css ?variables|主题|theme|数据结构|类型定义|\btypes?\b|typing|config ?provider/.test(
      h,
    ) ||
    // rules, values and arguments; `props`: the fields of the prop (Element)
    /校验规则|填充模式|^回调参数/.test(h) ||
    heading === 'props'
  )
    return null
  if (/方法|methods?\b|exposes?\b|instance/.test(h)) return 'methods'
  if (/事件|\bevents?\b/.test(h)) return 'events'
  if (/插槽|\bslots?\b/.test(h)) return 'slots'
  return undefined
}

/** `'a' | 'b'` literals, `可选值为 a b` hints, an options column. */
function optionsOf(type, desc, optionsCell) {
  const fromCell = strip(optionsCell || '')
  let found = []
  if (fromCell && !/^[—-]$/.test(fromCell)) {
    found = fromCell
      .split(/[\/,，、|]/)
      .map((x) => x.trim().replace(/^['"`]|['"`]$/g, ''))
      .filter((x) => x && !/^[—-]$/.test(x) && x.length < 40)
  }
  if (!found.length) {
    // `'a' | 'b'` or, in the antd 5+ docs, `` `a` \| `b` ``; type names
    // written in backticks are not values
    const literals = [...(type || '').matchAll(/['"`]([^'"`]*)['"`]/g)]
      // `Cascader.SHOW_PARENT`: the constant's value
      .map((m) => m[1].replace(/^[A-Z]\w*\.([A-Z][A-Z_]*)$/, '$1'))
      .filter(
        (x) =>
          !/^(string|number|boolean|object|function|any|null|undefined|ReactNode|ReactElement|CSSProperties)$/i.test(
            x,
          ),
      )
    if (literals.length > 1) found = literals
  }
  if (!found.length) {
    const m = (desc || '').match(/可选值(?:为|有|：|:)\s*([^，。；;]+)/)
    if (m) {
      found = [...m[1].matchAll(/`([^`]+)`/g)].map((x) =>
        x[1].replace(/^['"]|['"]$/g, ''),
      )
      if (!found.length)
        found = m[1]
          .split(/[\s、,，]+|或者?/)
          .map((x) => x.trim().replace(/^['"]|['"]$/g, ''))
          .filter((x) => /^[\w-]+$/.test(x))
    }
  }
  return [...new Set(found)]
}

/** `current (v-model)` -> `current` */
const baseName = (name) => name.replace(/\s*\(.*$/, '')

/**
 * `english`: an English doc paired with a Chinese one; also reads `Param`
 * tables and tables without leading pipes (element-ui).
 */
function parseMarkdown(md, english) {
  const lines = md.split('\n')
  const titleLine = lines.find((l) => /^#\s+/.test(l)) || ''
  const fm = md.match(/^---\n([\s\S]*?)\n---/)
  const front = {}
  if (fm)
    for (const l of fm[1].split('\n')) {
      const m = l.match(/^(\w+):\s*(.*)$/)
      if (m) front[m[1]] = m[2].trim()
    }
  // antd 5+: `group:\n  title: 通用`
  const group = fm?.[1].match(/^group:\s*\n\s+title:\s*(.+)$/m)
  if (group) front.group = group[1].trim()
  const title =
    (front.subtitle ? `${front.title} ${front.subtitle}` : '') ||
    titleLine.replace(/^#\s+/, '').trim()
  const intro = introOf(lines, front, Boolean(fm))
  const sections = []
  let heading = ''
  // under `type="circle"`: the props of one type of the component
  let variant = false
  // the kind of the last table under the heading
  let last
  let inCode = false
  const isRow = (x) =>
    /^\s*\|/.test(x) || (english && /\|/.test(x) && x.trim() !== '')
  const sep = english ? /^\s*\|?\s*:?-{2,}:?\s*\|/ : /^\s*\|?\s*:?-{2,}/
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (/^```/.test(l.trim())) {
      inCode = !inCode
      continue
    }
    if (inCode) continue
    const h = l.match(/^(#{2,4})\s+(.*)$/)
    if (h) {
      const text = strip(h[2]).replace(/\s+/g, ' ')
      variant = /^`?type=/.test(text)
      if (!variant) heading = text.replace(/\bscoped (?=slots?$)/i, '')
      last = undefined
      continue
    }
    if (isRow(l) && sep.test(lines[i + 1] || '')) {
      const header = splitRow(l)
      const byHeading = kindOfHeading(heading)
      let kind = byHeading === undefined ? kindOf(header, english) : byHeading
      const rows = []
      let j = i + 2
      for (; j < lines.length && isRow(lines[j]); j++)
        rows.push(splitRow(lines[j]))
      i = j - 1
      // `focus()`, not `value(v-model)` or `size ^(2.1.0)`
      if (
        rows.length &&
        rows.every((r) => /^`?\w+\((?!v-|slot)/.test(strip(r[0])))
      )
        kind = 'methods'
      // a second table of props: the fields of an object
      if (kind === 'props' && last === 'props') kind = null
      if (!kind) continue
      const col = (re) =>
        header.findIndex((x) => re.test(strip(x).toLowerCase()))
      const ci = {
        desc: col(/说明|描述|description/),
        type: col(/类型|type/),
        opts: col(/可选值|accepted/),
        def: col(/默认|default/),
      }
      // callbacks, which have a default, listed as methods
      if (
        kind === 'methods' &&
        ci.type >= 0 &&
        ci.def >= 0 &&
        rows.every((r) => /^function\(/i.test(strip(r[ci.type])))
      )
        kind = 'events'
      last = kind
      const known = new Set(
        sections
          .filter((s) => s.heading === heading && s.kind === kind)
          .flatMap((s) => s.rows.map((r) => baseName(r.name))),
      )
      sections.push({
        heading,
        kind,
        header: header.map(strip),
        rows: rows
          .map((r) => {
            const type =
              ci.type >= 0
                ? strip(r[ci.type])
                    .replace(/`/g, '')
                    .replace(/(^|\s)_|_(\s|$)/g, '$1$2')
                    .replace(/^_|_$/g, '')
                    .trim()
                : ''
            const desc = ci.desc >= 0 ? strip(r[ci.desc]).replace(/`/g, '') : ''
            return {
              name: strip(r[0])
                .replace(/`/g, '')
                // the version: `loading v2.10.1`
                .replace(/\s*(\bv)?\d+\.\d+(\.\d+)?\s*$/, '')
                .trim()
                // the slot without a name (element-ui)
                .replace(/^[—-]$/, kind === 'slots' ? 'default' : '$&'),
              desc,
              type,
              options: optionsOf(
                ci.type >= 0 ? strip(r[ci.type]) : '',
                ci.desc >= 0 ? strip(r[ci.desc]) : '',
                ci.opts >= 0 ? r[ci.opts] : '',
              ),
              // that of one type is not the one of the component
              default:
                ci.def >= 0 && !variant
                  ? strip(r[ci.def]).replace(/`/g, '').replace(/^_|_$/g, '')
                  : '',
            }
          })
          .filter((r) => r.name && !/^[—-]+$/.test(r.name))
          // those of every type come first
          .filter((r) => !variant || !known.has(baseName(r.name))),
      })
    }
  }
  return { title, front, intro, sections }
}

/** Plain text of an inline Markdown snippet. */
const plain = (s) =>
  strip(s)
    .replace(/`/g, '')
    .replace(/\*\*|__/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * The first paragraph under the title: the front matter description (antd
 * 5+), else the paragraph after the H1 (an H2 in the element-ui docs, which
 * have no front matter), possibly under an "Intro" heading (vant).
 */
function introOf(lines, front, hasFront) {
  if (front.description) return plain(front.description)
  let i = hasFront ? lines.indexOf('---', 1) + 1 : 0
  const para = []
  for (; i < lines.length; i++) {
    const l = lines[i].trim()
    if (!l) {
      if (para.length) break
      continue
    }
    const h = l.match(/^(#{1,6})\s+(.*)$/)
    if (h && !para.length) {
      if (h[1].length === 1 || (h[1].length === 2 && !hasFront)) continue
      if (/^(介绍|intro(duction)?)$/i.test(strip(h[2]))) continue
    }
    if (h || /^(```|\||:::|<|>|[-*+] |\d+\. |!\[)/.test(l)) break
    para.push(l)
  }
  return plain(para.join(' '))
}

/** Title of a page in the English docs: front matter, H1 or the first heading. */
function titleOf(md, parsed) {
  return (
    parsed.front.title ||
    parsed.title ||
    plain((md.match(/^#{1,2}\s+(.*)$/m) || [])[1] || '')
  )
}

/** English component titles of the docs navigation: page -> title. */
function navTitles(lib, dir) {
  const out = {}
  const put = (path, title) => {
    out[path.replace(/^\//, '').replace(/\/.*$/, '')] ||= title
  }
  if (lib === 'element-ui') {
    const nav = JSON.parse(readFileSync(join(dir, 'nav.config.json'), 'utf8'))
    for (const g of nav['en-US'])
      for (const gr of g.groups || [])
        for (const it of gr.list) put(it.path, it.title)
  } else if (lib === 'element-plus') {
    const groups = JSON.parse(readFileSync(join(dir, 'component.json'), 'utf8'))
    for (const g of Object.values(groups))
      for (const it of g.children || []) put(it.link, it.text)
  } else if (lib.startsWith('vant')) {
    const src = readFileSync(
      join(dir, lib === 'vant2' ? 'vant.config.js' : 'vant.config.mjs'),
      'utf8',
    )
    const en = src.slice(src.indexOf("'en-US'", src.indexOf("'zh-CN'")))
    for (const it of en.matchAll(/path:\s*'([^']+)',\s*title:\s*'([^']+)'/g))
      put(it[1], it[2])
  }
  return out
}

/** Row names compared across the languages, without a version tag (`badge v`). */
const nameKey = (name) =>
  name
    .replace(/\s+v\d*(\.\d+)*\s*$/, '')
    .toLowerCase()
    .replace(/\s+/g, '')

/**
 * Adds the English heading and row descriptions of the English doc: each
 * section is paired with the English section of the same kind sharing the
 * most row names (the one at the same position when none do), each row with
 * the English row of the same name in it, else in any section of that kind.
 */
function addEnglish(page, en, missing) {
  const seen = {}
  for (const s of page.sections) {
    const list = en.sections.filter((x) => x.kind === s.kind)
    const index = (seen[s.kind] = (seen[s.kind] ?? -1) + 1)
    const names = new Set(s.rows.map((r) => nameKey(r.name)))
    let twin = list[index]
    let best = 0
    for (const x of list) {
      const shared = x.rows.filter((r) => names.has(nameKey(r.name))).length
      if (shared > best) [twin, best] = [x, shared]
    }
    s.headingEn = twin?.heading ?? ''
    for (const r of s.rows) {
      const find = (rows) =>
        rows.find((x) => nameKey(x.name) === nameKey(r.name))
      const match = find(twin?.rows || []) || find(list.flatMap((x) => x.rows))
      r.descEn = match?.desc ?? ''
      if (!match)
        missing.rows.push({ page: page.page, kind: s.kind, name: r.name })
    }
  }
}

/** Headings compared across the languages (element-plus): `Tabs 事件` is `Tabs Events`. */
const headingKey = (heading) =>
  heading
    .toLowerCase()
    .replace('属性', 'attribute')
    .replace('事件', 'event')
    .replace('插槽', 'slot')
    .replace(/\^\([^)]*\)/g, '')
    .replace(/[^a-z\u4e00-\u9fff]/g, '')
    .replace(/s$/, '')

/** Chinese title, intro and descriptions (heading -> name -> description) of the element-plus site. */
function zhDescriptions(html) {
  const out = {}
  const re =
    /<h3 id="([^"]+)"[^>]*>((?:(?!<\/h3>)[\s\S])*)<\/h3>\s*<div class="vp-table"><table>([\s\S]*?)<\/table>/g
  let m
  while ((m = re.exec(html))) {
    const heading = strip(m[2])
      .replace(/\s*​\s*$/, '')
      .trim()
    const rows = {}
    for (const tr of m[3].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const tds = [...tr[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((x) => x[1])
      if (tds.length < 2) continue
      const name = strip(
        tds[0].replace(/<span class="vp-tag[^"]*">[\s\S]*?<\/span>/g, ''),
      ).trim()
      rows[name] = strip(tds[1])
    }
    out[headingKey(heading)] = rows
  }
  const title = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '')
  const intro = plain(
    (html.match(/<\/h1>(?:\s*<!---->)*\s*<p>([\s\S]*?)<\/p>/) || [])[1] || '',
  )
  return { title, intro, sections: out }
}

/** The pages of a library, the text of its parsed.json and what has no English. */
function parseLibrary(lib) {
  const dir = join(root, lib)
  const nav = navTitles(lib, dir)
  const missing = { pages: [], rows: [] }
  const pages = []
  for (const f of readdirSync(dir)
    .filter((x) => x.endsWith('.md'))
    .sort()) {
    const page = f.replace(/\.md$/, '')
    const md = readFileSync(join(dir, f), 'utf8')
    const parsed = parseMarkdown(md)
    const { intro, ...rest } = parsed
    const entry = { page, ...rest }
    if (lib === 'element-plus') {
      // English docs: title, heading and desc (Chinese where the site has
      // it) stay as they were, the unified English fields mirror them
      entry.titleEn = titleOf(md, parsed) || nav[page] || ''
      entry.introEn = intro
      entry.introZh = ''
      for (const s of entry.sections) {
        s.headingEn = s.heading
        for (const r of s.rows) r.descEn = r.desc
      }
      if (existsSync(join(dir, 'zh', `${page}.html`))) {
        const zh = zhDescriptions(
          readFileSync(join(dir, 'zh', `${page}.html`), 'utf8'),
        )
        entry.titleZh = zh.title.replace(/\s*​.*$/, '')
        entry.introZh = zh.intro
        for (const s of entry.sections) {
          const rows = zh.sections[headingKey(s.heading)] || {}
          for (const r of s.rows)
            r.desc = rows[r.name.replace(/\s*\^\([^)]*\)/g, '')] || r.desc
        }
      }
    } else {
      entry.introZh = intro
      const enFile = join(dir, 'en', f)
      if (existsSync(enFile)) {
        const enMd = readFileSync(enFile, 'utf8')
        const en = parseMarkdown(enMd, true)
        entry.titleEn = titleOf(enMd, en) || nav[page] || ''
        entry.introEn = en.intro
        addEnglish(entry, en, missing)
      } else {
        missing.pages.push(page)
        entry.titleEn = nav[page] || ''
        entry.introEn = ''
        for (const s of entry.sections) {
          s.headingEn = ''
          for (const r of s.rows) r.descEn = ''
        }
      }
    }
    pages.push(entry)
  }
  return { dir, pages, missing, parsed: JSON.stringify(pages, null, 1) }
}

module.exports = { parseLibrary }

if (require.main === module) {
  const only = process.argv.slice(2)
  for (const lib of only.length ? only : LIBS) {
    const { dir, pages, missing, parsed } = parseLibrary(lib)
    writeFileSync(join(dir, 'parsed.json'), parsed)
    writeFileSync(
      join(dir, 'missing-en.json'),
      JSON.stringify(missing, null, 1),
    )
    const rows = pages.flatMap((p) => p.sections.flatMap((s) => s.rows))
    const withApi = pages.filter((p) =>
      p.sections.some((s) => s.kind === 'props'),
    )
    console.log(
      lib,
      'pages',
      pages.length,
      'with props tables',
      withApi.length,
      'sections',
      pages.reduce((n, p) => n + p.sections.length, 0),
      'English pages',
      pages.length - missing.pages.length,
      'rows with descEn',
      `${rows.filter((r) => r.descEn).length}/${rows.length}`,
    )
  }
}
