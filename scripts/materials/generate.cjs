// node scripts/materials/generate.cjs <lib> [--write]
// Generates the metas of every documented component of a library from the
// docs fetched by fetch-docs.cjs and parsed by parse.cjs. Without --write it
// only prints the summary.
const { execFileSync } = require('node:child_process')
const { createRequire } = require('node:module')
const {
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
} = require('node:fs')
const { join } = require('node:path')
const recipes = require('./recipes.cjs')

const [lib, ...flags] = process.argv.slice(2)
const write = flags.includes('--write')
const { DOCS, LIBRARIES, MATERIALS } = require('./paths.cjs')
if (!MATERIALS[lib])
  throw new Error(
    `Unknown library ${lib}: ${Object.keys(MATERIALS).join(', ')}`,
  )
const dir = MATERIALS[lib]
const req = createRequire(join(dir, 'package.json'))
const docs = JSON.parse(readFileSync(join(DOCS, lib, 'parsed.json'), 'utf8'))

const LIBS = {
  'element-ui': {
    entry: 'element-ui/lib/element-ui.common.js',
    prefix: 'El',
    group: { 'zh-CN': 'Element 组件', 'en-US': 'Element Components' },
    css: "import 'element-ui/lib/theme-chalk/index.css'",
    doc: (p) => `https://element.eleme.cn/#/zh-CN/component/${p}`,
  },
  'element-plus': {
    prefix: 'El',
    exportPrefix: 'El',
    group: { 'zh-CN': 'Element 组件', 'en-US': 'Element Components' },
    css: "import 'element-plus/dist/index.css'",
    // Vue 3 has no global registration: the renderer registers these
    directives: { loading: 'vLoading' },
    doc: (p) => `https://element-plus.org/zh-CN/component/${p}.html`,
  },
  vant2: {
    entry: 'vant/lib/index.js',
    prefix: 'Van',
    group: { 'zh-CN': 'Vant 组件', 'en-US': 'Vant Components' },
    css: "import 'vant/lib/index.css'",
    doc: (p) => `https://vant-ui.github.io/vant/v2/#/zh-CN/${p}`,
  },
  vant4: {
    entry: 'vant/lib/index.js',
    prefix: 'Van',
    group: { 'zh-CN': 'Vant 组件', 'en-US': 'Vant Components' },
    css: "import 'vant/lib/index.css'",
    doc: (p) => `https://vant-ui.github.io/vant/#/zh-CN/${p}`,
  },
  antd1: {
    prefix: 'A',
    group: { 'zh-CN': 'Ant Design 组件', 'en-US': 'Ant Design Components' },
    css: "import 'ant-design-vue/dist/antd.css'",
    doc: (p) => `https://1x.antdv.com/components/${p}-cn/`,
    subs: true,
  },
  antd4: {
    prefix: 'A',
    group: { 'zh-CN': 'Ant Design 组件', 'en-US': 'Ant Design Components' },
    css: "import 'ant-design-vue/dist/reset.css'",
    doc: (p) => `https://antdv.com/components/${p}-cn`,
  },
  // React: antd's own component names (`Button`, `Typography.Text`); its
  // styles are CSS-in-JS
  antd6: {
    prefix: '',
    group: { 'zh-CN': 'Ant Design 组件', 'en-US': 'Ant Design Components' },
    doc: (p) => `https://ant.design/components/${p}-cn`,
    subs: true,
    // not composed in a page: render-prop and context components, and the
    // deprecated ones (List, the children forms of items / options / treeData)
    // documented without a props table of their own
    extra: { layout: ['Layout.Header', 'Layout.Content', 'Layout.Footer'] },
    // native attributes the docs only mention ("支持原生 input 的其他属性")
    nativeProps: {
      placeholder:
        /^(Input(\.(Password|Search|TextArea))?|InputNumber|Mentions)$/,
    },
    skip: /^(Alert\.ErrorBoundary|App|ConfigProvider|Form\.(ErrorList|List|Provider)|List(\..*)?|Collapse\.Panel|Anchor\.Link|Mentions\.Option|Select\.(Option|OptGroup)|Tree\.TreeNode|TreeSelect\.TreeNode|Transfer\.Operation)$/,
  },
}
// Package and Vue version of each library: one table for every script
for (const key of Object.keys(LIBS)) Object.assign(LIBS[key], LIBRARIES[key])

const L = LIBS[lib]

// ---------- browser globals for the libraries ----------
const { JSDOM } = req('jsdom')
const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
})
for (const key of Object.getOwnPropertyNames(dom.window)) {
  if (key in globalThis) continue
  try {
    globalThis[key] = dom.window[key]
  } catch {}
}
globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.navigator = dom.window.navigator
dom.window.matchMedia = () => ({
  matches: false,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
})
globalThis.matchMedia = dom.window.matchMedia
const origLog = console.log
console.log = () => {}
console.warn = () => {}
const library = req(L.entry || L.pkg)
console.log = origLog

// ---------- runtime components ----------
const isReactComponent = (v) =>
  typeof v === 'function' || (!!v && typeof v === 'object' && !!v.$$typeof)
const isComponent = (v) =>
  L.react
    ? isReactComponent(v)
    : (v &&
        typeof v === 'object' &&
        (typeof v.render === 'function' ||
          typeof v.setup === 'function' ||
          v.template ||
          ((v.mixins || v.props) && v.name))) ||
      // Functional components (Ant Design 4's TreeSelectNode)
      (typeof v === 'function' && /^[A-Z]/.test(v.displayName || ''))
const norm = (s) => s.replace(/[^a-z0-9]/gi, '').toLowerCase()
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const pascal = (s) => camel(s).replace(/^\w/, (c) => c.toUpperCase())

function propsOf(comp, seen = new Set()) {
  if (!comp || seen.has(comp)) return {}
  seen.add(comp)
  const out = {}
  for (const m of comp.mixins || []) Object.assign(out, propsOf(m, seen))
  if (comp.extends) Object.assign(out, propsOf(comp.extends, seen))
  const p = comp.props
  if (Array.isArray(p)) for (const n of p) out[camel(n)] = {}
  else if (p) for (const [k, v] of Object.entries(p)) out[camel(k)] = v
  return out
}

const runtime = new Map() // normalized key -> { exportName, subName, comp }
const addRuntime = (key, entry, weak) => {
  const k = norm(key)
  if (!runtime.has(k) || (!weak && runtime.get(k).weak))
    runtime.set(k, { ...entry, weak })
}
for (const [name, value] of Object.entries(library)) {
  if (!/^[A-Z]/.test(name) || !isComponent(value)) continue
  addRuntime(name, { exportName: name, comp: value })
  if (L.exportPrefix)
    addRuntime(
      name.replace(new RegExp('^' + L.exportPrefix), ''),
      { exportName: name, comp: value },
      true,
    )
  if (L.subs) {
    for (const [sub, sv] of Object.entries(value)) {
      if (!/^[A-Z]/.test(sub) || !isComponent(sv) || sv === value) continue
      // React statics: `Typography.Text`; hooks and helpers are lowercase
      addRuntime(name + sub, { exportName: name, subName: sub, comp: sv })
      addRuntime(sub, { exportName: name, subName: sub, comp: sv }, true)
      for (const [sub2, sv2] of Object.entries(sv)) {
        if (/^[A-Z]/.test(sub2) && isComponent(sv2) && sv2 !== sv)
          addRuntime(name + sub + sub2, {
            exportName: name,
            subName: `${sub}.${sub2}`,
            comp: sv2,
          })
      }
    }
  }
}

// ---------- nav: titles and categories ----------
/** A designer text in both locales. */
const i18n = (zh, en) => ({ type: 'i18n', 'zh-CN': zh, 'en-US': en })
const OTHERS = { 'zh-CN': '其他', 'en-US': 'Others' }

/** Front matter field of an English doc page (`group: X` or `group: { title }` of antd 5+). */
function enFront(docsLib, page, field) {
  const file = join(DOCS, docsLib, 'en', `${page}.md`)
  if (!existsSync(file)) return undefined
  const fm = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1]
  if (!fm) return undefined
  const m =
    (field === 'group' && fm.match(/^group:\s*\n\s+title:\s*(.+)$/m)) ||
    fm.match(new RegExp(`^${field}:[ \\t]*(\\S.*)$`, 'm'))
  return m?.[1].trim()
}

function navOf() {
  const nav = {}
  // category: { 'zh-CN', 'en-US' }
  const put = (page, title, category) => {
    nav[page.replace(/^\//, '').replace(/\/.*$/, '')] = { title, category }
  }
  if (lib === 'element-ui') {
    const cat = {
      Basic: '基础组件',
      Form: '表单组件',
      Data: '数据展示',
      Notice: '反馈组件',
      Navigation: '导航组件',
      Others: '其他',
    }
    const zh = JSON.parse(
      readFileSync(join(DOCS, lib, 'nav.config.json'), 'utf8'),
    )['zh-CN']
    for (const g of zh)
      for (const gr of g.groups || [])
        for (const it of gr.list)
          put(
            it.path,
            it.title,
            cat[gr.groupName]
              ? { 'zh-CN': cat[gr.groupName], 'en-US': gr.groupName }
              : OTHERS,
          )
  } else if (lib === 'element-plus') {
    const cat = {
      basic: '基础组件',
      configuration: '配置组件',
      form: '表单组件',
      data: '数据展示',
      navigation: '导航组件',
      feedback: '反馈组件',
      others: '其他',
    }
    const groups = JSON.parse(
      readFileSync(join(DOCS, lib, 'component.json'), 'utf8'),
    )
    for (const [k, g] of Object.entries(groups))
      for (const it of g.children || [])
        put(
          it.link,
          null,
          cat[k] ? { 'zh-CN': cat[k], 'en-US': g.text || k } : OTHERS,
        )
  } else if (lib.startsWith('vant')) {
    const src = readFileSync(
      join(DOCS, lib, lib === 'vant2' ? 'vant.config.js' : 'vant.config.mjs'),
      'utf8',
    )
    // the groups of a locale: path -> [title, group title]
    const groupsOf = (locale) => {
      // the locale blocks (`'zh-CN': {`), not `defaultLang: 'en-US'`
      const at = (l) => src.search(new RegExp(`'${l}':\\s*\\{`))
      const start = at(locale)
      const next = at(locale === 'zh-CN' ? 'en-US' : 'zh-CN')
      const part = src.slice(start, next > start ? next : undefined)
      const out = {}
      for (const m of part.matchAll(
        /title:\s*'([^']+)',\s*items:\s*\[([\s\S]*?)\]\s*,?\s*\}/g,
      ))
        for (const it of m[2].matchAll(
          /path:\s*'([^']+)',\s*title:\s*'([^']+)'/g,
        ))
          out[it[1]] = [it[2], m[1]]
      return out
    }
    const en = groupsOf('en-US')
    for (const [path, [title, group]] of Object.entries(groupsOf('zh-CN')))
      put(path, title, {
        'zh-CN': group,
        'en-US': en[path]?.[1] || OTHERS['en-US'],
      })
  }
  return nav
}
const nav = navOf()
const antd4Types = /^antd[14]$/.test(lib)
  ? Object.fromEntries(
      JSON.parse(readFileSync(join(DOCS, 'antd4', 'parsed.json'), 'utf8'))
        .filter((p) => p.front?.type)
        .map((p) => [
          p.page,
          {
            'zh-CN': p.front.type,
            'en-US': enFront('antd4', p.page, 'type') || OTHERS['en-US'],
          },
        ]),
    )
  : {}

// ---------- doc rows -> meta ----------
/** Native attributes the docs list and the components forward to their inner element. */
const NATIVE_ATTRS = new Set([
  'placeholder',
  'maxlength',
  'minlength',
  'readonly',
  'disabled',
  'autofocus',
  'autocomplete',
  'name',
  'rows',
  'max',
  'min',
  'step',
  'multiple',
  'capture',
  'accept',
  'alt',
  'referrerpolicy',
  'referrerPolicy',
  'inputmode',
  'inputAlign',
  'tabindex',
  'form',
  'resize',
  'id',
])
const KIND_WORDS =
  /\b(attributes?|props?|events?|slots?|methods?|exposes?|api)\b|属性|事件|插槽|方法|参数/gi
const zhOf = (title) => {
  // `表单 (支持 v-model，1.5.0 新增)`: the notes in parentheses go
  const clean = (title || '').replace(/\s*[（(][^)）]*[)）]/g, '').trim()
  return (
    clean.replace(/^[A-Za-z][\w.\s-]*?\s+(?=[^\x00-\x7f])/, '').trim() || clean
  )
}

function modelName(raw) {
  const parts = raw.split(/[\s/()（）,，]+/).filter(Boolean)
  const vm = parts.find((p) => p === 'v-model' || p.startsWith('v-model:'))
  return { vmodel: vm, base: parts.find((p) => !p.startsWith('v-model')) || vm }
}

function parseDefault(raw, kind, types) {
  const d = (raw || '')
    .trim()
    .replace(/^['"`]|['"`]$/g, '')
    .replace(/^[A-Z]\w*\.([A-Z][A-Z_]*)$/, '$1')
  if (!d || /^[—–-]+$/.test(d) || /^(undefined|null)$/.test(d)) return undefined
  // a prop with several setters: a boolean or number default keeps its type
  if (types?.has('bool') && /^(true|false)$/.test(d)) return d === 'true'
  if (types?.has('number') && /^-?\d+(\.\d+)?$/.test(d)) return Number(d)
  // `true` / `false` of a prop without a boolean setter: not a string
  if (types && /^(true|false)$/.test(d)) return undefined
  if (kind === 'bool')
    return d === 'true' ? true : d === 'false' ? false : undefined
  if (kind === 'number')
    return /^-?\d+(\.\d+)?$/.test(d) ? Number(d) : undefined
  // `true` / `false` of a prop without a boolean setter: not a string
  if (kind === 'string')
    return /^[\w#.%\-\s]{1,30}$/.test(d) && !/^(true|false)$/.test(d)
      ? d
      : undefined
  return undefined
}

/**
 * Icon set of `CIconSetter` for the `icon` props of a library. Element Plus
 * takes icon components, not the class names of Element UI.
 */
const ICON_LIBRARY = { 'element-ui': 'element', vant2: 'vant', vant4: 'vant' }

function setterOf(name, row, runtimeProp) {
  const t = (row.type || '').toLowerCase()
  // the members of the union, not those of an object type in it
  let top = t
  while (/\{[^{}]*\}/.test(top)) top = top.replace(/\{[^{}]*\}/g, ' object ')
  const types = new Set()
  if (/bool/.test(top)) types.add('bool')
  if (/number/.test(top)) types.add('number')
  if (/string|date|css/.test(top)) types.add('string')
  if (/func|=>|\(\)/.test(top)) types.add('function')
  if (/object|array|\[\]|record|map/.test(top)) types.add('json')
  if (/vnode|slot|component|render|reactnode|reactelement/.test(top))
    types.add('slot')
  // a React node is also a string: offer both
  const nodeString =
    L.react && types.has('slot') && !/=>/.test(t) && !types.has('string')
  if (nodeString) types.add('string')
  if (!types.size && runtimeProp) {
    const rt = [runtimeProp.type ?? runtimeProp].flat()
    for (const x of rt) {
      if (x === Boolean) types.add('bool')
      else if (x === Number) types.add('number')
      else if (x === String) types.add('string')
      else if (x === Function) types.add('function')
      else if (x === Object || x === Array) types.add('json')
    }
  }
  if (!types.size) types.add('string')
  // `'a' | 'b'` literals of the type (its backticks already stripped):
  // parsed.json misreads them inside backticks (`` `'a'` \| `'b'` ``)
  const literals = [...(row.type || '').matchAll(/'([^']*)'|"([^"]*)"/g)]
    .map((m) => (m[1] ?? m[2]).replace(/^[A-Z]\w*\.([A-Z][A-Z_]*)$/, '$1'))
    .filter((x) => x)
  const options = (
    literals.length > 1 ? [...new Set(literals)] : row.options || []
  ).filter((o) => (o && !/\s/.test(o.trim())) || /^[\w-]+$/.test(o))
  // type names (`string[]`, `Record`, `HTMLElement`) and prose are not values
  if (
    options.some(
      (o) =>
        /\[\]$|^(Record|Window|Object|Array|Function|Date|Promise|HTML\w*)$/.test(
          o,
        ) || /[一-鿿]/.test(o),
    )
  )
    options.length = 0
  const setters = []
  if (
    options.length > 1 &&
    (types.has('string') || types.has('number') || /enum/.test(t))
  ) {
    setters.push({
      componentName: options.length <= 4 ? 'RadioGroupSetter' : 'SelectSetter',
      props: {
        options: options.map((o) => ({
          title: o,
          value:
            types.has('number') && /^\d+$/.test(o) && !types.has('string')
              ? Number(o)
              : o,
        })),
      },
    })
  } else if (types.has('string')) {
    setters.push(
      /color/i.test(name)
        ? 'ColorSetter'
        : name === 'icon' && ICON_LIBRARY[lib]
          ? {
              componentName: 'CIconSetter',
              props: { library: ICON_LIBRARY[lib] },
            }
          : 'StringSetter',
    )
  }
  if (types.has('number')) setters.push('NumberSetter')
  if (types.has('bool')) setters.push('BoolSetter')
  if (types.has('json')) setters.push('JsonSetter')
  if (types.has('function')) setters.push('FunctionSetter')
  if (types.has('slot') && (L.react || !setters.length))
    setters.push({
      componentName: 'SlotSetter',
      initialValue: { type: 'JSSlot', value: [] },
    })
  // the string a ReactNode allows comes after the declared types
  if (nodeString && (types.has('bool') || types.has('number'))) {
    const at = setters.indexOf('StringSetter')
    const last = Math.max(
      setters.indexOf('BoolSetter'),
      setters.indexOf('NumberSetter'),
    )
    if (at !== -1 && at < last)
      setters.splice(last, 0, ...setters.splice(at, 1))
  }
  const kind =
    setters[0] === 'BoolSetter'
      ? 'bool'
      : setters[0] === 'NumberSetter'
        ? 'number'
        : 'string'
  const asConfig = (x) => (typeof x === 'string' ? { componentName: x } : x)
  return {
    setter: setters.length === 1 ? setters[0] : setters.map(asConfig),
    kind,
    types,
  }
}

function label(desc, name) {
  const first = (desc || '')
    // a leading note: `（受控）展开指定的树节点`
    .replace(/^\s*[（(][^)）]*[)）]\s*/, '')
    .split(/[，。,；;（(：:\n]/)
    .map((x) => x.trim())
    // generic openings of antd descriptions
    .filter((x) => x && !/^(语法糖|可选|可选参数|必填)$/.test(x))[0]
    ?.replace(/^设置(?![后为])/, '')
    .trim()
  return first && first.length <= 14 && /[一-鿿]/.test(first) ? first : name
}

/** The English label: label()'s rule on the English description, at most four words. */
function labelEn(descEn, name) {
  const first = (descEn || '')
    .replace(/^\s*\([^)]*\)\s*/, '')
    .split(/[,.;(:\n]|\s-\s/)
    .map((x) => x.trim())
    .filter((x) => x && !/^(optional|required)$/i.test(x))[0]
    ?.replace(/^(set|sets|setting)\s+/i, '')
    .trim()
  return first &&
    first.length <= 30 &&
    first.split(/\s+/).length <= 4 &&
    /[a-z]/i.test(first) &&
    !/[一-鿿]/.test(first)
    ? first[0].toUpperCase() + first.slice(1)
    : name
}

/** `title` of a prop: a short label and the description as the tip. */
function propTitle(row, name) {
  return {
    label: i18n(label(row.desc, name), labelEn(row.descEn, name)),
    tip:
      row.desc || row.descEn
        ? i18n(row.desc || name, row.descEn || name)
        : undefined,
  }
}

const ALIASES = {
  dropdownmenuitem: 'DropdownItem',
  menugroup: 'MenuItemGroup',
  formitem: 'FormItem',
  tablecolumn: 'TableColumn',
}
/** Aliases on one docs page: the TreeNode of tree-select is TreeSelect's. */
const PAGE_ALIASES =
  lib === 'antd4' ? { 'tree-select': { treenode: 'TreeSelectNode' } } : {}
/**
 * A row of a React props table: `on*` callbacks are events, ReactNode props
 * take a string or a slot; the names are checked against antd's types later
 * (checkReactProps).
 */
function reactRow(spec, row) {
  // ~~name~~: deprecated; config-only and semantic styling props
  if (
    /~~/.test(row.name) ||
    /^[（(]仅支持全局配置/.test(row.desc) ||
    /^(classNames|styles|prefixCls|rootClassName|className|style|key|ref|children)$/.test(
      row.name,
    ) ||
    !/^[a-zA-Z][\w]*$/.test(row.name) ||
    // dayjs values cannot be written in a schema
    /dayjs/i.test(row.type)
  )
    return
  if (/^on[A-Z]/.test(row.name)) {
    if (spec.events.some((e) => e.name === row.name)) return
    spec.events.push({
      name: row.name,
      description: i18n(row.desc || row.name, row.descEn || row.name),
      template: `${row.name}(...args) {\n  // ${row.descEn || row.name}\n  console.log('${row.name}', ...args)\n}`,
    })
    return
  }
  if (spec.props.some((p) => p.name === row.name)) return
  const { setter, kind, types } = setterOf(row.name, row)
  const prop = {
    name: row.name,
    title: propTitle(row, row.name),
    setter,
    supportVariable: true,
  }
  const dv = parseDefault(row.default, kind, types)
  if (dv !== undefined) prop.defaultValue = dv
  spec.props.push(prop)
}

const specs = new Map() // material componentName -> spec
const skipped = []
const keyOf = (heading) =>
  heading
    // antd: `{#anchor}` ids and `共同的 API` (the main component's)
    .replace(/\{#[^}]*\}/g, '')
    .replace(/^共同的/, '')
    .replace(/\^\([^)]*\)/g, '')
    .replace(/[（(][^)）]*[)）]/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/\b\d+\.\d+(\.\d+)?\+?/g, '')
    .replace(KIND_WORDS, '')
    .trim()
// `tab` documents Tabs and Tab: the container is the main component
const mainKeyOf = (page) => {
  const plural = pascal(page.page) + 's'
  return page.sections.some((x) => norm(keyOf(x.heading)) === norm(plural)) &&
    runtime.has(norm(plural))
    ? plural
    : pascal(page.page)
}
/** Runtime component -> the page documenting it as its main component. */
const home = new Map()
for (const page of docs) {
  const key = mainKeyOf(page)
  // bare sub-component names (`Grid` of Card.Grid) do not make a home; the
  // unprefixed names of prefixed exports (`Table` of ElTable) do
  const found = [
    runtime.get(norm(key)),
    L.exportPrefix && runtime.get(norm(L.exportPrefix + key)),
  ].find((entry) => entry && !entry.weak)
  if (found && !home.has(found.comp)) home.set(found.comp, page.page)
}
for (const page of docs) {
  const mainKey = mainKeyOf(page)
  let lastKey = ''
  const hasNamed = page.sections.some(
    (x) =>
      x.kind === 'props' &&
      keyOf(x.heading) &&
      !/^api$/i.test(keyOf(x.heading)) &&
      runtime.has(norm(ALIASES[norm(keyOf(x.heading))] || keyOf(x.heading))),
  )
  const sections = page.sections.flatMap((x) =>
    /\//.test(keyOf(x.heading))
      ? keyOf(x.heading)
          .split('/')
          .map((part) => ({
            ...x,
            heading:
              part.trim() +
              (x.kind === 'events'
                ? ' Events'
                : x.kind === 'slots'
                  ? ' Slots'
                  : ''),
          }))
      : [x],
  )
  for (const s of sections) {
    if (!['props', 'events', 'slots'].includes(s.kind)) continue
    // a `Props` table next to named ones describes a config object
    if (
      s.kind === 'props' &&
      hasNamed &&
      !keyOf(s.heading) &&
      /^props?$/i.test(s.heading.trim())
    ) {
      skipped.push(`${page.page}:${s.heading} (config)`)
      continue
    }
    let key = keyOf(s.heading)
    key = PAGE_ALIASES[page.page]?.[norm(key)] || ALIASES[norm(key)] || key
    // `Tree props` on the tree-select page documents TreeSelect
    if (
      key &&
      norm(mainKey).startsWith(norm(key)) &&
      norm(mainKey).length - norm(key).length > 1 &&
      runtime.has(norm(mainKey))
    )
      key = mainKey
    if (!key && s.kind !== 'props' && lastKey) key = lastKey
    if (!key || /^api$/i.test(key)) key = mainKey
    if (s.kind === 'props') lastKey = key
    const found =
      (norm(key) !== norm(mainKey) && runtime.get(norm(mainKey + key))) ||
      runtime.get(norm(key)) ||
      (key.includes('.') ? runtime.get(norm(key.split('.').pop())) : undefined)
    if (!found) {
      skipped.push(`${page.page}:${s.heading}`)
      continue
    }
    // a component's own page documents it; other pages only reference it
    if (home.has(found.comp) && home.get(found.comp) !== page.page) {
      skipped.push(
        `${page.page}:${s.heading} (documented on ${home.get(found.comp)})`,
      )
      continue
    }
    const componentName = L.react
      ? found.exportName + (found.subName ? `.${found.subName}` : '')
      : L.prefix +
        found.exportName.replace(
          new RegExp('^' + (L.exportPrefix || '\\0')),
          '',
        ) +
        (found.subName ? found.subName.replace('.', '') : '')
    let spec = specs.get(componentName)
    if (!spec) {
      const isMain =
        !found.subName &&
        (norm(found.exportName) === norm(mainKey) ||
          norm(found.exportName.replace(/^El/, '')) === norm(mainKey))
      const navEntry = nav[page.page] || {}
      const pageZh =
        zhOf(navEntry.title || page.titleZh || page.title) || mainKey
      const docTitleEn = (page.titleEn || '')
        .replace(/\s*\([^)]*\)/g, '')
        .trim()
      const pageEn = docTitleEn || mainKey
      const subTitle = found.subName
        ? found.subName.split('.').pop()
        : found.exportName.replace(/^El/, '')
      spec = {
        componentName,
        page: page.page,
        ...found,
        isMain,
        title: isMain ? pageZh : `${pageZh} ${subTitle}`,
        titleEn: isMain ? pageEn : `${pageEn} ${subTitle}`,
        // the page intro describes its main component; without an English
        // one the English text is the title, never the Chinese intro
        intro:
          isMain && (page.introZh || page.introEn)
            ? {
                zh: page.introZh || page.introEn,
                en: page.introEn || docTitleEn || componentName,
              }
            : undefined,
        category:
          navEntry.category ||
          (L.react
            ? page.front?.group
              ? {
                  'zh-CN': page.front.group,
                  'en-US': enFront(lib, page.page, 'group') || OTHERS['en-US'],
                }
              : OTHERS
            : lib.startsWith('antd')
              ? antd4Types[page.page] || OTHERS
              : OTHERS),
        props: [],
        events: [],
        slots: [],
        defaultSlot: false,
        runtimeProps: propsOf(found.comp),
        emits: Array.isArray(found.comp.emits)
          ? found.comp.emits
          : Object.keys(found.comp.emits || {}),
        dropped: [],
      }
      specs.set(componentName, spec)
    }
    for (const row of s.rows) {
      if (/deprecated|废弃/i.test(row.name + ' ' + row.desc.slice(0, 20)))
        continue
      row.name = row.name
        .replace(/\^\([^)]*\)/g, '')
        .replace(/\*/g, '')
        .replace(/\s+v?\d+(\.\d+)+\+?$/, '')
        .trim()
      if (L.react && s.kind === 'props') {
        reactRow(spec, row)
        continue
      }
      if (s.kind === 'props') {
        const { vmodel, base } = modelName(row.name)
        const propName = camel(base || '')
        let model = vmodel
        // Vue 3 libraries without modelValue bind `v-model:<prop>` (Ant Design Vue: `value(v-model)`)
        if (
          model === 'v-model' &&
          L.vue === 3 &&
          !('modelValue' in spec.runtimeProps) &&
          base &&
          base !== 'v-model' &&
          camel(base) in spec.runtimeProps
        )
          model = `v-model:${camel(base)}`
        const target = model
          ? model === 'v-model'
            ? L.vue === 2
              ? found.comp.model?.prop || 'value'
              : 'modelValue'
            : camel(model.slice(8))
          : propName
        if (
          !target ||
          /^(class|style|key|ref)$/.test(target) ||
          spec.props.some((p) => p.name === (model || target))
        )
          continue
        const declared =
          target in spec.runtimeProps || propName in spec.runtimeProps
        const rp = spec.runtimeProps[target] ?? spec.runtimeProps[propName]
        if (
          !declared &&
          /slot|vnode/i.test(row.type) &&
          /^[\w-]+$/.test(row.name)
        ) {
          // documented as a prop, rendered from a slot
          if (!spec.slots.includes(propName)) {
            spec.slots.push(propName)
            spec.props.push({
              name: propName,
              title: propTitle(row, propName),
              setter: {
                componentName: 'SlotSetter',
                initialValue: { type: 'JSSlot', value: [] },
              },
            })
          }
          continue
        }
        if (
          !declared &&
          !(
            model &&
            ('value' in spec.runtimeProps || 'modelValue' in spec.runtimeProps)
          ) &&
          !NATIVE_ATTRS.has(target)
        ) {
          spec.dropped.push(row.name)
          continue
        }
        const { setter, kind } = setterOf(target, row, rp)
        const prop = {
          name: model || target,
          title: propTitle(row, model || target),
          setter,
          supportVariable: true,
        }
        const dv = parseDefault(row.default, kind)
        if (dv !== undefined) prop.defaultValue = dv
        spec.props.push(prop)
      } else if (s.kind === 'events') {
        const name = row.name.replace(/\(.*$/, '').trim().split(/\s+/)[0]
        if (!name || name.startsWith('update:')) continue
        const evName = L.vue === 3 ? camel(name) : name
        const key = 'on' + evName[0].toUpperCase() + evName.slice(1)
        if (spec.events.some((e) => e.name === key)) continue
        const params = (row.type || row.default || '')
          .replace(/[^\w,\s]/g, ' ')
          .trim()
        const fn = camel('on-' + name.replace(/[^\w-]/g, '-'))
        spec.events.push({
          name: key,
          description: i18n(row.desc || name, row.descEn || name),
          template: `${fn}(${params ? '...args, ' : ''}extParams) {\n  // ${row.descEn || name}\n  console.log('${fn}', ${params ? '...args' : 'extParams'})\n}`,
        })
      } else if (s.kind === 'slots') {
        const name = row.name.replace(/[`\s]|\(.*$/g, '').split(/[/|]/)[0]
        if (!name || name === '-') continue
        if (name === 'default' || name === '—') {
          // a scoped default slot customizes rendering, it does not hold children
          if (!/参数|scope|\{|params|parameter/i.test(row.desc + row.type))
            spec.defaultSlot = true
          continue
        }
        if (
          spec.slots.includes(name) ||
          spec.props.some((p) => p.name === name)
        )
          continue
        spec.slots.push(name)
        spec.props.push({
          name,
          title: propTitle(row, name),
          setter: {
            componentName: 'SlotSetter',
            initialValue: { type: 'JSSlot', value: [] },
          },
        })
      }
    }
  }
}

// ---------- nesting, modals, snippets ----------
const CHILD =
  /(Item|Option|OptGroup|Pane|Panel|Step|Col|Column|Tab|Link|Meta|Node|Button|Anchor|Swipe|SubMenu|Submenu|ItemGroup|Divider)$/
/** Components living in a slot of their main component: no parent rule. */
const SLOT_CHILD = /(DropdownMenu)$/
for (const spec of specs.values()) {
  const siblings = [...specs.values()].filter(
    (o) => o !== spec && o.page === spec.page,
  )
  const main = siblings.find((o) => o.isMain)
  const containers = siblings.filter(
    (o) =>
      o.isMain || /(Group|SubMenu|Submenu|ItemGroup)$/.test(o.componentName),
  )
  const child =
    CHILD.test(spec.componentName) &&
    (!/Group$/.test(spec.componentName) ||
      /(ItemGroup|OptGroup|OptionGroup)$/.test(spec.componentName))
  spec.parents =
    !spec.isMain && main && child && !SLOT_CHILD.test(spec.componentName)
      ? containers.filter((o) => o !== spec).map((o) => o.componentName)
      : undefined
  // Element dropdown items belong to the dropdown menu
  if (
    /DropdownItem$/.test(spec.componentName) &&
    specs.has(spec.componentName.replace(/Item$/, 'Menu'))
  )
    spec.parents = [spec.componentName.replace(/Item$/, 'Menu')]
  // the Element dropdown menu goes into the `dropdown` slot of its dropdown
  if (/^ElDropdownMenu$/.test(spec.componentName)) spec.parents = ['Slot']
  // Column groups only exist inside their table (Ant Design reads them as data)
  if (/Table\.?ColumnGroup$/.test(spec.componentName)) {
    spec.parents = [spec.componentName.replace(/\.?ColumnGroup$/, '')]
  }
  spec.isModal =
    /(Dialog|Drawer|Modal|Popup|ActionSheet|ShareSheet|ImagePreview|Overlay|Tour|Sku)$/.test(
      spec.componentName,
    )
}

const CLICKABLE = /(Button|Link|Tag)$/
function metaOf(spec) {
  // Vue docs leave out the native click; React events are all documented
  if (
    !L.react &&
    CLICKABLE.test(spec.componentName) &&
    !spec.events.some((e) => e.name === 'onClick')
  ) {
    spec.events.unshift({
      name: 'onClick',
      description: i18n('点击时触发', 'Triggered on click'),
      template:
        "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
    })
  }
  const recipe =
    (L.react
      ? recipes.reactSnippet(spec, specs)
      : recipes.snippet(lib, spec, specs)) || {}
  // props the component requires
  const required = Object.entries(spec.runtimeProps).filter(
    ([, def]) => def && typeof def === 'object' && def.required,
  )
  for (const [name, def] of required) {
    recipe.props ||= {}
    if (name in recipe.props) continue
    const doc = spec.props.find(
      (p) =>
        p.name === name ||
        (p.name.startsWith('v-model') &&
          (name === 'value' ||
            name === 'modelValue' ||
            p.name === `v-model:${name}`)),
    )
    const type = [def.type].flat()[0]
    recipe.props[name] =
      doc?.defaultValue ??
      (type === Number
        ? 50
        : type === Boolean
          ? false
          : type === Array
            ? []
            : type === Object
              ? {}
              : name === 'action'
                ? '#'
                : '')
  }
  const component = {}
  if (
    L.react
      ? recipes.reactContainer(spec)
      : spec.defaultSlot && !recipes.textual(spec)
  )
    component.isContainer = true
  if (spec.isModal) component.isModal = true
  if (spec.parents?.length)
    component.nestingRule = { parentWhitelist: spec.parents }
  const title = i18n(spec.title, spec.titleEn)
  const meta = {
    componentName: spec.componentName,
    title,
    ...(spec.intro ? { description: i18n(spec.intro.zh, spec.intro.en) } : {}),
    group: i18n(L.group['zh-CN'], L.group['en-US']),
    category: i18n(spec.category['zh-CN'], spec.category['en-US']),
    docUrl: L.doc(spec.page),
    devMode: 'proCode',
    configure: {
      props: spec.props,
      supports: {
        style: true,
        className: true,
        events: spec.events,
        loop: true,
        condition: true,
      },
      component,
    },
    snippets: [
      {
        title,
        screenshot: spec.screenshot,
        schema: { componentName: spec.componentName, ...recipe },
      },
    ],
  }
  return meta
}

/**
 * Drops the documented props and events antd's types do not declare: a
 * TypeScript file lists them as keys of the props of `typeof X`, one per
 * line, and every error line names a missing one.
 */
function reactPropsSource(list) {
  const lines = [
    '// Generated by scripts/materials/generate.cjs: the prop and event names of',
    `// the metas, type-checked against ${L.pkg} (pnpm lint:type).`,
    // the props of a function or class component, without React's constraint
    'type Keys<T> = T extends (props: infer P, ...rest: any[]) => any ? keyof P : T extends new (props: infer P, ...rest: any[]) => any ? keyof P : never',
    `import { ${[...new Set(list.map((s) => s.exportName))].sort().join(', ')} } from '${L.pkg}'`,
  ]
  const at = new Map() // line -> [spec, name]
  list.forEach((spec, i) => {
    const type = `typeof ${spec.exportName}${spec.subName ? `.${spec.subName}` : ''}`
    lines.push(`export const c${i}: Keys<${type}>[] = [`)
    for (const name of [
      ...spec.props.map((p) => p.name),
      ...spec.events.map((e) => e.name),
    ]) {
      at.set(lines.length + 1, [spec, name])
      lines.push(`  '${name}',`)
    }
    lines.push(']')
  })
  return { text: `${lines.join('\n')}\n`, at }
}

function checkReactProps(list) {
  const file = join(dir, '.props-check.ts')
  const config = join(dir, '.props-check.json')
  const { text, at } = reactPropsSource(list)
  writeFileSync(file, text)
  writeFileSync(
    config,
    JSON.stringify({
      extends: '@cdlab996/lowcode-tsconfig/base.json',
      compilerOptions: { noEmit: true, skipLibCheck: true },
      files: ['.props-check.ts'],
    }),
  )
  let output = ''
  try {
    execFileSync('pnpm', ['exec', 'tsc', '-p', config], {
      cwd: dir,
      encoding: 'utf8',
    })
  } catch (error) {
    output = String(error.stdout)
  } finally {
    rmSync(file, { force: true })
    rmSync(config, { force: true })
  }
  for (const m of output.matchAll(/\.props-check\.ts\((\d+),\d+\): error/g)) {
    const entry = at.get(Number(m[1]))
    if (!entry) throw new Error(`Unexpected type error: ${output}`)
    const [spec, name] = entry
    spec.props = spec.props.filter((p) => p.name !== name)
    spec.events = spec.events.filter((e) => e.name !== name)
    spec.dropped.push(name)
  }
}

// components a page shows without their own props table
for (const [page, names] of Object.entries(L.extra ?? {})) {
  const main = [...specs.values()].find((x) => x.page === page && x.isMain)
  for (const name of names) {
    const [exportName, subName] = name.split('.')
    const comp = library[exportName]?.[subName]
    if (!main || !comp || specs.has(name)) continue
    specs.set(name, {
      ...main,
      componentName: name,
      exportName,
      subName,
      comp,
      isMain: false,
      title: `${main.title} ${subName}`,
      titleEn: `${main.titleEn} ${subName}`,
      intro: undefined,
      props: [],
      events: [],
      slots: [],
      dropped: [],
    })
  }
}

for (const [prop, components] of Object.entries(L.nativeProps ?? {}))
  for (const spec of specs.values())
    if (components.test(spec.componentName))
      reactRow(spec, { name: prop, desc: '', type: 'string', default: '' })

if (L.skip)
  for (const [name, spec] of specs)
    if (L.skip.test(name)) {
      specs.delete(name)
      skipped.push(`${spec.page}:${name} (not a page component)`)
    }
if (L.react) checkReactProps([...specs.values()])

const out = [...specs.values()].sort((a, b) =>
  a.componentName.localeCompare(b.componentName),
)
const covered = new Set(out.map((x) => x.page))
const summary = {
  lib,
  components: out.length,
  uncovered: docs
    .filter(
      (p) =>
        p.sections.some((x) => x.kind === 'props') &&
        !out.some((o) => o.page === p.page && o.isMain),
    )
    .map((p) => p.page),
  props: out.reduce((n, s) => n + s.props.length, 0),
  events: out.reduce((n, s) => n + s.events.length, 0),
  dropped: out
    .filter((s) => s.dropped.length)
    .map((s) => `${s.componentName}: ${s.dropped.join(', ')}`),
  skipped,
}

if (write) {
  const lowcode = join(dir, 'src', 'lowcode')
  rmSync(lowcode, { recursive: true, force: true })
  const shots = join(dir, 'screenshots')
  mkdirSync(shots, { recursive: true })
  writeFileSync(
    join(shots, 'fallback.svg'),
    readFileSync(join(__dirname, 'fallback.svg')),
  )
  for (const spec of out) {
    const name = spec.componentName
      .replace(new RegExp('^' + L.prefix), '')
      .replace(/\./g, '')
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .toLowerCase()
    const folder = join(lowcode, name)
    mkdirSync(folder, { recursive: true })
    spec.screenshot = existsSync(join(shots, `${name}.webp`))
      ? `./screenshots/${name}.webp`
      : './screenshots/fallback.svg'
    writeFileSync(
      join(folder, 'meta.ts'),
      `import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'\n\n// Generated from the ${L.pkg} docs (${spec.page}); see ${L.doc(spec.page)}\nconst meta = ${JSON.stringify(metaOf(spec), null, 2)} as IPublicTypeComponentMetadata\n\nexport default meta\n`,
    )
  }
  // entry: the library components under the material names
  if (L.react) {
    writeReactEntry(out)
    mkdirSync(join(dir, 'tests'), { recursive: true })
    writeFileSync(join(dir, 'tests', 'props.ts'), reactPropsSource(out).text)
  } else writeVueEntry(out)
  // The repository's formatting
  execFileSync('pnpm', ['exec', 'biome', 'check', '--write', dir], {
    stdio: 'ignore',
  })
}
console.log(
  JSON.stringify({ ...summary, names: out.map((s) => s.componentName) }),
)

/** React: the exports the metas name; sub-components are statics (`Typography.Text`). */
function writeReactEntry(list) {
  const names = [...new Set(list.map((s) => s.exportName))].sort()
  const lines = [`export { ${names.join(', ')} } from '${L.pkg}'`, '']
  writeFileSync(join(dir, 'src', 'index.ts'), lines.join('\n'))
}

function writeVueEntry(out) {
  const top = out.filter((s) => !s.subName)
  const subs = out.filter((s) => s.subName)
  const lines = [L.css]
  if (subs.length)
    lines.push(
      `import { ${[...new Set(subs.map((s) => s.exportName))].sort().join(', ')} } from '${L.pkg}'`,
    )
  lines.push(
    '',
    'export {',
    ...top.map(
      (s) =>
        `  ${s.exportName === s.componentName ? s.exportName : `${s.exportName} as ${s.componentName}`},`,
    ),
    `} from '${L.pkg}'`,
  )
  for (const s of subs)
    lines.push(`export const ${s.componentName} = ${s.exportName}.${s.subName}`)
  // Directives for `v-<name>` props (see the material builder README)
  const directives = Object.entries(L.directives ?? {})
  if (directives.length) {
    lines.splice(
      1,
      0,
      `import { ${directives.map(([, exported]) => exported).join(', ')} } from '${L.pkg}'`,
    )
    lines.push(
      '',
      `export const directives = { ${directives.map(([name, exported]) => `${name}: ${exported}`).join(', ')} }`,
    )
  }
  lines.push('')
  writeFileSync(join(dir, 'src', 'index.ts'), lines.join('\n'))
}
