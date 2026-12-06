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
const { checkDocs } = require('./check-docs.cjs')
const { isContainer } = require('./containers.cjs')
const { listsOf, plain } = require('./lists.cjs')
const recipes = require('./recipes.cjs')

const [lib, ...flags] = process.argv.slice(2)
const write = flags.includes('--write')
const { DOCS, LIBRARIES, MATERIALS } = require('./paths.cjs')
if (!MATERIALS[lib])
  throw new Error(
    `Unknown library ${lib}: ${Object.keys(MATERIALS).join(', ')}`,
  )
checkDocs(lib)
const dir = MATERIALS[lib]
const req = createRequire(join(dir, 'package.json'))
const docs = JSON.parse(readFileSync(join(DOCS, lib, 'parsed.json'), 'utf8'))

/**
 * The icon library of Ant Design: `AIcon` (`Icon`) names one of its icons, the
 * other props are those of the library's icons (`base`).
 */
const antdIcons = (pkg, base) => ({
  pkg,
  component: 'Icon',
  prop: 'type',
  example: 'SearchOutlined',
  names: /(Outlined|Filled|TwoTone)$/,
  base,
  document(page, name) {
    // the rest of the page is how to install the library and make icons
    const intro = (text) => text?.match(/^[^。.]*[。.]/)?.[0]
    page.introZh = intro(page.introZh)
    page.introEn = intro(page.introEn)
    page.sections = page.sections
      .filter((s) => /^通用图标/.test(s.heading))
      .map((s) => ({
        ...s,
        heading: 'API',
        rows: [
          name,
          // "Only supports the two-tone icon" comes first: no label
          ...s.rows.map((row) =>
            row.name === 'twoToneColor'
              ? {
                  ...row,
                  desc: '双色图标的主要颜色，仅适用双色图标',
                  descEn: 'Two-tone color, only for two-tone icons',
                }
              : row,
          ),
        ],
      }))
    if (!page.sections.length) throw new Error('No props of the icons')
  },
})

const LIBS = {
  'element-ui': {
    entry: 'element-ui/lib/element-ui.common.js',
    prefix: 'El',
    group: { 'zh-CN': 'Element 组件', 'en-US': 'Element Components' },
    css: "import 'element-ui/lib/theme-chalk/index.css'",
    // the scrollbar has no page
    doc: (p) =>
      `https://element.eleme.cn/#/zh-CN/component${p === 'scrollbar' ? '' : `/${p}`}`,
  },
  'element-plus': {
    prefix: 'El',
    exportPrefix: 'El',
    group: { 'zh-CN': 'Element 组件', 'en-US': 'Element Components' },
    css: "import 'element-plus/dist/index.css'",
    // Vue 3 has no global registration: the renderer registers these
    directives: { loading: 'vLoading' },
    // an svg without a size, for the ElIcon of the library to hold
    icons: {
      pkg: '@element-plus/icons-vue',
      component: 'SvgIcon',
      prop: 'name',
      example: 'Search',
      names: /^[A-Z]/,
      document(page, name) {
        page.sections.push({
          heading: 'SvgIcon Attributes',
          kind: 'props',
          title: ['SVG 图标', 'SVG Icon'],
          intro: {
            zh: 'Element Plus 图标集中的一个图标，放在图标组件中使用。',
            en: 'One of the Element Plus icons, placed in an Icon.',
          },
          rows: [name],
        })
      },
    },
    doc: (p) => `https://element-plus.org/zh-CN/component/${p}.html`,
  },
  vant2: {
    entry: 'vant/lib/index.js',
    prefix: 'Van',
    group: { 'zh-CN': 'Vant 组件', 'en-US': 'Vant Components' },
    css: "import 'vant/lib/index.css'",
    doc: (p) => `https://vant-ui.github.io/vant/v2/#/zh-CN/${p}`,
    // functions whose component is their `Component` static
    services: ['Dialog', 'ImagePreview', 'Notify'],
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
    icons: antdIcons(
      '@ant-design/icons-vue',
      '@ant-design/icons-vue/lib/components/AntdIcon',
    ),
  },
  // React: antd's own component names (`Button`, `Typography.Text`); its
  // styles are CSS-in-JS
  antd6: {
    prefix: '',
    group: { 'zh-CN': 'Ant Design 组件', 'en-US': 'Ant Design Components' },
    doc: (p) => `https://ant.design/components/${p}-cn`,
    icons: antdIcons('@ant-design/icons'),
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
for (const name of L.services ?? [])
  addRuntime(name, {
    exportName: name,
    subName: 'Component',
    service: true,
    comp: library[name].Component,
  })

// ---------- what the docs leave out ----------
/** A documented row. */
const row = (name, type, desc, descEn, options = [], value = '') => ({
  name,
  type,
  desc,
  descEn,
  options,
  default: value,
})
/** The default slot: a snippet without a recipe has a text in it. */
const CHILDREN = row('default', '', '', '')
const DISABLED = row('disabled', 'boolean', '是否禁用', 'Disabled')
const HOVERABLE = row(
  'hoverable',
  'boolean',
  '鼠标移过时可浮起',
  'Lift up when hovered',
  [],
  'true',
)
const DRAGGER_HEIGHT = row(
  'height',
  'number',
  '拖拽区域的高度',
  'Drop area height',
)
const LINK = [
  row('href', 'string', '跳转地址', 'Link URL'),
  row(
    'target',
    'string',
    '打开方式，即 a 标签的 target 属性',
    'Link target, the target attribute of the a tag',
    ['_self', '_blank', '_parent', '_top'],
  ),
  row('ellipsis', 'boolean', '自动溢出省略', 'Ellipsis on overflow'),
]
const ACTIVE = row(
  'active',
  'boolean',
  '是否展示动画效果',
  'Show animation effect',
  [],
  'false',
)
/** The docs write the values of these into a description or an object type. */
const rowProps = (align, justify) => [
  row('align', 'string', '垂直对齐方式', 'Vertical alignment', align, 'top'),
  row(
    'justify',
    'string',
    '水平排列方式',
    'Horizontal arrangement',
    justify,
    'start',
  ),
]
const JUSTIFY = ['start', 'end', 'center', 'space-around', 'space-between']
const buttonGroup = (...sizes) => ({
  props: [row('size', 'string', '按钮大小', 'Size of the buttons', sizes)],
  slots: [CHILDREN],
})
const picker = (section, omit) => ({
  // its own `format` comes first
  props: [section, '共同的 API', 'DatePicker'],
  events: ['共有的事件', 'DatePicker 事件'],
  // preset, or of the time and date panels
  omit: new RegExp(
    `^(picker|showTime.*|showNow|showToday|disabledTime|ok${omit})$`,
  ),
})
const pageOf = (pages, name) => pages.find((p) => p.page === name)
const rowsOf = (page, heading) =>
  page.sections.find((s) => s.heading === heading).rows

/**
 * Adds components without tables of their own: page -> component -> its rows,
 * or the headings of the tables on the page with them. The names not matching
 * `only` and those matching `omit` are left out; `title` replaces the one taken
 * from the page.
 */
function supplement(pages) {
  for (const [name, components] of Object.entries(pages)) {
    const page = pageOf(docs, name)
    const rows = (x) => {
      if (typeof x !== 'string') return [x]
      const found = page.sections.filter((s) => s.heading === x)
      if (!found.length)
        throw new Error(`No table "${x}" on ${name}: run parse.cjs`)
      return found.flatMap((s) => s.rows)
    }
    const added = Object.entries(components).flatMap(([heading, entry]) => {
      const { title, only, omit } = entry
      const kinds = ['props', 'events', 'slots'].filter((kind) => entry[kind])
      // an empty table is enough for a component without props
      return (kinds.length ? kinds : ['props']).map((kind) => ({
        heading,
        kind,
        title,
        rows: (entry[kind] ?? [])
          .flatMap(rows)
          .filter((r) => !omit?.test(r.name) && (!only || only.test(r.name)))
          .map((r) => ({ ...r })),
      }))
    })
    page.sections.push(...added)
  }
}

/** By library: the docs completed. */
const SUPPLEMENTS = {
  antd1() {
    // the page heads it like the Form.Item of the form page
    const form = pageOf(docs, 'form-model')
    form.category = 'form'
    Object.assign(
      form.sections.find((s) => s.heading === 'Form.Item'),
      {
        heading: 'FormModel.Item',
        title: ['表单 FormModelItem', 'FormModelItem'],
      },
    )
    rowsOf(pageOf(docs, 'grid'), 'Row').unshift(
      ...rowProps(['top', 'middle', 'bottom'], JUSTIFY),
    )
    pageOf(docs, 'tag').sections.find(
      (s) => s.heading === 'Tag.CheckableTag',
    ).title = ['标签 CheckableTag', 'Tag CheckableTag']
    supplement({
      button: { 'Button.Group': buttonGroup('large', 'default', 'small') },
      card: { 'Card.Grid': { props: [HOVERABLE], slots: [CHILDREN] } },
      'form-model': { 'FormModel.Item': { slots: [CHILDREN] } },
      layout: {
        'Layout.Header': {},
        'Layout.Content': {},
        'Layout.Footer': {},
      },
      menu: { 'Menu.Divider': {} },
      // its group sets whether it is checked
      radio: {
        'Radio.Button': { props: [DISABLED, 'Radio'], omit: /checked|\(/i },
      },
      upload: {
        'Upload.Dragger': {
          props: [DRAGGER_HEIGHT, 'API'],
          events: ['事件'],
          slots: [CHILDREN],
        },
      },
    })
  },
  antd4() {
    rowsOf(pageOf(docs, 'grid'), 'Row').unshift(
      ...rowProps(
        ['top', 'middle', 'bottom', 'stretch'],
        [...JUSTIFY, 'space-evenly'],
      ),
    )
    // it is 0 without an `offsetBottom` only
    rowsOf(pageOf(docs, 'affix'), 'API').find(
      (r) => r.name === 'offsetTop',
    ).default = ''
    // the deprecated AnchorLink: the `items` of Anchor
    const anchor = pageOf(docs, 'anchor')
    anchor.sections = anchor.sections.filter((x) => x.heading !== 'Link Props')
    supplement({
      button: { ButtonGroup: buttonGroup('large', 'middle', 'small') },
      card: { CardGrid: { props: [HOVERABLE], slots: [CHILDREN] } },
      'date-picker': {
        WeekPicker: picker('DatePicker\\[picker=week]', ''),
        MonthPicker: picker('DatePicker\\[picker=month]', '|dateRender'),
        QuarterPicker: picker('DatePicker\\[picker=quarter]', '|dateRender'),
      },
      image: {
        ImagePreviewGroup: {
          props: ['API'],
          only: /^(preview|default)$/,
          slots: [CHILDREN],
        },
      },
      layout: { LayoutHeader: {}, LayoutContent: {}, LayoutFooter: {} },
      skeleton: {
        SkeletonAvatar: { props: [ACTIVE, 'SkeletonAvatarProps'] },
        SkeletonButton: { props: ['SkeletonButtonProps (3.0+)'] },
        SkeletonImage: {},
        SkeletonInput: {
          props: [
            ACTIVE,
            row('size', 'string', '输入框的大小', 'Size of the input', [
              'large',
              'small',
              'default',
            ]),
            row('block', 'boolean', '撑满父元素的宽度', 'Fit the parent width'),
          ],
        },
      },
      typography: {
        TypographyLink: {
          props: [...LINK, 'Typography.Text'],
          slots: [
            'slots',
            row(
              'editableEnterIcon',
              '',
              '在编辑段中自定义“enter”图标',
              'Custom "enter" icon in the edit field',
            ),
          ],
          // a link has no expandable ellipsis; `editableEnterIcon` misspelled
          omit: /^(ellipsis.|enterEnterIcon)/,
        },
      },
      upload: {
        UploadDragger: {
          props: [DRAGGER_HEIGHT, 'API'],
          events: ['事件'],
          slots: [CHILDREN],
        },
      },
    })
  },
  antd6() {
    supplement({
      cascader: { 'Cascader.Panel': { props: ['API'] } },
      skeleton: {
        'Skeleton.Image': { props: [ACTIVE] },
        'Skeleton.Node': { props: [ACTIVE] },
      },
      typography: {
        'Typography.Link': { props: [...LINK, 'Typography.Text'] },
      },
      upload: { 'Upload.Dragger': { props: [DRAGGER_HEIGHT, 'API'] } },
    })
  },
  'element-ui'() {
    supplement({
      button: {
        ButtonGroup: { slots: [CHILDREN], title: ['按钮组', 'ButtonGroup'] },
      },
      dropdown: {
        DropdownMenu: { title: ['下拉菜单列表', 'DropdownMenu'] },
      },
      container: { Main: {} },
    })
    pageOf(docs, 'icon').sections.push({
      heading: 'Attributes',
      kind: 'props',
      rows: [
        row(
          'name',
          'string',
          '图标名称，即不带 el-icon- 前缀的图标类名，例如 search',
          'Icon name, the icon class without el-icon-, such as search',
        ),
      ],
    })
    // TimeSelect: the attributes of the time picker page that are not about
    // ranges or Date values; its own options are the fields of picker-options
    const time = pageOf(docs, 'time-picker')
    const text = (s) => s.replace(/TimePicker/g, 'TimeSelect')
    time.sections.push(
      {
        heading: 'TimeSelect Attributes',
        kind: 'props',
        title: ['时间选择', 'TimeSelect'],
        rows: rowsOf(time, 'Attributes')
          .filter(
            ({ name }) =>
              !/^(start-placeholder|end-placeholder|range-separator|is-range|arrow-control|value-format)$/.test(
                name,
              ),
          )
          .map((r) => ({
            ...r,
            type: /TimeSelect/.test(r.type) ? 'string' : r.type,
            options: r.name === 'default-value' ? [] : r.options,
            desc: text(r.desc),
            descEn: text(r.descEn),
            ...(r.name === 'placeholder'
              ? { desc: '占位内容', descEn: 'Placeholder' }
              : {}),
            ...(r.name === 'picker-options'
              ? {
                  desc: '可选时间',
                  descEn: 'Time options',
                  fields: rowsOf(time, 'Time Select Options'),
                }
              : {}),
          })),
      },
      {
        heading: 'TimeSelect Events',
        kind: 'events',
        rows: rowsOf(time, 'Events'),
      },
    )
    // no page: the one of Element Plus, as far as Element UI has its props
    const plus = pageOf(
      JSON.parse(
        readFileSync(join(DOCS, 'element-plus', 'parsed.json'), 'utf8'),
      ),
      'scrollbar',
    )
    const zh = {
      native: '是否使用原生滚动条样式',
      'wrap-style': '包裹容器的自定义样式',
      'wrap-class': '包裹容器的自定义类名',
      'view-style': '视图的自定义样式',
      'view-class': '视图的自定义类名',
      noresize:
        '不响应容器尺寸变化，如果容器尺寸不会发生变化，最好设置它可以优化性能',
      tag: '视图的元素标签',
    }
    docs.push({
      ...plus,
      title: plus.titleZh,
      category: 'container',
      sections: [
        {
          heading: 'Attributes',
          kind: 'props',
          rows: Object.entries(zh).map(([name, desc]) => ({
            ...rowsOf(plus, 'Attributes').find((r) => r.name === name),
            desc,
          })),
        },
        { heading: 'Slots', kind: 'slots', rows: [CHILDREN] },
      ],
    })
  },
  'element-plus'() {
    // its page links to the tables of the two
    const tables = (page, omit, ...headings) =>
      headings.map((heading) => {
        const found = pageOf(docs, page).sections.find(
          (s) => s.heading === heading,
        )
        return {
          ...found,
          heading: `TreeSelect ${found.kind}`,
          rows: found.rows
            .filter((r) => !omit.test(r.name))
            // the names of icon components are no values of the props
            .map((r) => ({
              ...r,
              default: /icon$/.test(r.name) ? '' : r.default,
            })),
        }
      })
    pageOf(docs, 'tree-select').sections.unshift(
      // the options are those of the tree, its default slot renders a node
      ...tables(
        'select',
        /^(options|props|default)\b/,
        'Select Attributes',
        'Select Events',
        'Select Slots',
      ),
      ...tables('tree', /^default$/, 'Attributes', 'Events'),
    )
  },
  vant2() {
    // the component tables lack v-model; Notify has only that of the function
    const preview = pageOf(docs, 'image-preview')
    rowsOf(preview, 'Props').unshift(
      row(
        'v-model',
        'boolean',
        '是否展示图片预览',
        'Whether to show the image preview',
      ),
    )
    const notify = pageOf(docs, 'notify')
    const options = rowsOf(notify, 'Options')
    notify.sections = [
      {
        heading: 'Props',
        kind: 'props',
        rows: [
          row(
            'v-model',
            'boolean',
            '是否展示通知',
            'Whether to show the notify',
          ),
          // closing after `duration` is up to the function
          ...options.filter(({ name }) => !/^(duration|on[A-Z].*)$/.test(name)),
        ],
      },
      {
        heading: 'Events',
        kind: 'events',
        rows: options
          .filter(({ name }) => /^on[A-Z]/.test(name))
          .map((r) => ({
            ...r,
            name: r.name.slice(2).toLowerCase(),
            type: '',
            default: '',
          })),
      },
      { heading: 'Slots', kind: 'slots', rows: [CHILDREN] },
    ]
    // the class of the node, as everywhere
    for (const page of [preview, notify])
      for (const s of page.sections)
        s.rows = s.rows.filter((r) => !/^class-?name$/i.test(r.name))
  },
}
SUPPLEMENTS[lib]?.()

// ---------- icons: one component of the material for an icon library ----------
if (L.icons) {
  // `src/icon.ts` renders the icon its `prop` names
  const { pkg, component, prop, example, base } = L.icons
  addRuntime(component, {
    exportName: component,
    local: './icon',
    comp: { props: { [prop]: String, ...(base && req(base).default.props) } },
  })
  L.icons.document(pageOf(docs, 'icon'), {
    name: prop,
    desc: `图标名称，即 ${pkg} 的导出名，例如 ${example}`,
    descEn: `Icon name, an export of ${pkg} such as ${example}`,
    type: 'string',
  })
}

// ---------- nav: titles and categories ----------
/** A designer text in both locales. */
const i18n = (zh, en) => ({ type: 'i18n', 'zh-CN': zh, 'en-US': en })
const OTHERS = {
  'zh-CN': '其他',
  // as their docs do
  'en-US': lib.startsWith('antd') ? 'Other' : 'Others',
}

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
for (const page of docs)
  if (nav[page.category])
    nav[page.page] = { category: nav[page.category].category }
const antd4Types = /^antd[14]$/.test(lib)
  ? Object.fromEntries(
      JSON.parse(readFileSync(join(DOCS, 'antd4', 'parsed.json'), 'utf8'))
        .filter((p) => p.front?.type)
        .map((p) => [
          p.page,
          {
            // the app page
            'zh-CN': p.front.type.replace('其它', OTHERS['zh-CN']),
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
  'href',
  'target',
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
  // `true` / `false` of a prop without a boolean setter: not a string; `slot`
  // tells how to pass it
  if (kind === 'string')
    return /^[\w#.%\-\s]{1,30}$/.test(d) && !/^(true|false|slot)$/.test(d)
      ? d
      : undefined
  return undefined
}

const SLOT = {
  componentName: 'SlotSetter',
  initialValue: { type: 'JSSlot', value: [] },
}
const asConfig = (x) => (typeof x === 'string' ? { componentName: x } : x)
const iconSetter = (library, component, nameProp, wrapper) => ({
  componentName: 'CIconSetter',
  props: {
    library,
    ...(component ? { component, nameProp } : {}),
    ...(wrapper ? { wrapper } : {}),
  },
})
/**
 * Icons of a library: a prop that takes a name (`string`), or a node
 * (`node`); `slots`: the only ones that take it. The icon props of Element Plus
 * take components, which no setter writes: an icon goes into the slot of the
 * same name, where the component has one.
 */
const ICONS = {
  'element-ui': { string: iconSetter('element') },
  vant2: {
    string: iconSetter('vant'),
    node: iconSetter('vant', 'VanIcon', 'name'),
  },
  vant4: {
    string: iconSetter('vant'),
    node: iconSetter('vant', 'VanIcon', 'name'),
  },
  'element-plus': {
    node: iconSetter('element-plus', 'ElSvgIcon', 'name', 'ElIcon'),
    slots: new RegExp(
      `^(${[
        'El(Alert|Button|CollapseItem|DropdownItem|Link|PageHeader|Step)\\.icon',
        'El(Autocomplete|Input|InputNumber|InputTag)\\.(prefix|suffix)',
        'El(Cascader|Select|SelectV2|TreeSelect)\\.prefix',
        'ElDatePicker(Panel)?\\.(prev|next)-(month|year)',
        'ElInput\\.password-icon',
        'ElInputNumber\\.(decrease|increase)-icon',
        'ElSwitch\\.(active|inactive)(-action)?',
        'ElTableColumn\\.filter-icon',
        'ElTabs\\.add-icon',
      ].join('|')})$`,
    ),
  },
  antd1: { node: iconSetter('antd3', 'AIcon', 'type') },
  antd4: { node: iconSetter('antd', 'AIcon', 'type') },
  antd6: { node: iconSetter('antd', 'Icon', 'type') },
}[lib]
const iconName = (setter) => [setter, asConfig('StringSetter')]
const iconNode = (setter) => [setter, SLOT]
const time = (format) => ({ componentName: 'TimePicker', props: { format } })
/** The setters of single props, by `Component.prop`. */
const SETTERS = {
  ...listsOf(lib, {
    string: ICONS?.string && iconName(ICONS.string),
    node: ICONS?.node && iconNode(ICONS.node),
  }),
  ...{
    'element-ui': {
      'ElBreadcrumb.separatorClass': iconName(iconSetter('element')),
      'ElCalendar.v-model': [
        { componentName: 'DateSetter', props: { format: 'YYYY-MM-DD' } },
        ...['StringSetter', 'NumberSetter'].map(asConfig),
      ],
      'ElStep.icon': [...iconName(iconSetter('element')), SLOT],
      ...Object.fromEntries(
        ['start', 'end', 'minTime', 'maxTime'].map((name) => [
          `ElTimeSelect.pickerOptions.${name}`,
          [time('HH:mm'), asConfig('StringSetter')],
        ]),
      ),
    },
    'element-plus': {
      'ElSvgIcon.name': iconName(iconSetter('element-plus')),
      ...Object.fromEntries(
        ['start', 'end', 'minTime', 'maxTime'].map((name) => [
          `ElTimeSelect.${name}`,
          [time('HH:mm'), asConfig('StringSetter')],
        ]),
      ),
    },
    vant2: { 'VanIcon.name': iconName(iconSetter('vant')) },
    vant4: {
      'VanIcon.name': iconName(iconSetter('vant')),
      'VanTimePicker.minTime': [time('HH:mm:ss'), asConfig('StringSetter')],
      'VanTimePicker.maxTime': [time('HH:mm:ss'), asConfig('StringSetter')],
    },
    antd1: {
      'AAvatar.icon': iconName(iconSetter('antd3')),
      'AButton.icon': iconName(iconSetter('antd3')),
      'AIcon.type': iconName(iconSetter('antd3')),
    },
    antd4: { 'AIcon.type': iconName(iconSetter('antd')) },
    antd6: { 'Icon.type': iconName(iconSetter('antd')) },
  }[lib],
}
/** Named like an icon: a function may take its place, or no slot has the name. */
const NOT_ICON = /^(ATableColumn\.filterIcon|ATypography\w*\.enterEnterIcon)$/

/** Whether a prop takes an icon node: by its name, or by its name and text. */
function takesIconNode(name, row) {
  return (
    /icon$/i.test(name) ||
    (/^(prefix|suffix|overflowedIndicator)$/.test(name) &&
      /图标|\bicon/i.test(`${row.desc} ${row.descEn}`))
  )
}

/** Whether a CSS color: by its name, or by its name and text. */
function takesColor(path, row) {
  const name = path.slice(path.lastIndexOf('.') + 1)
  return (
    /colou?r$/i.test(name) ||
    /^((El)?ColorPicker(Panel)?)\.(v-model|value|defaultValue)$/.test(path) ||
    (/^(fill|background)$/.test(name) && /色|背景/.test(row.desc))
  )
}

/** The setter of the items of a list of strings or numbers. */
function plainItem(row, runtimeProp, setters) {
  const type = (row.type || '')
    .replace(/\\|\s/g, '')
    .replace(/^array/i, '')
    .replace(/\([\w|]+\)\[\]/g, 'string[]')
  // `| ((input) => string[])`: the function keeps its setter
  const members = type.replace(/\|\(\(.*$/, '').split('|')
  const declared = [runtimeProp?.type ?? runtimeProp ?? Array].flat()
  if (
    !declared.includes(Array) ||
    !members.every((member) => /^(string|number)\[\]$/.test(member))
  )
    return
  // the names of the values
  if (setters[0].props?.options) return setters[0]
  return members.includes('string[]') ? 'StringSetter' : 'NumberSetter'
}

/**
 * The setter of `path` (`Component.prop`): what its type tells (setterOf),
 * or a better one for icons, lists, colors and times.
 */
function setterFor(path, name, row, runtimeProp) {
  const result = setterOf(name, row, runtimeProp, path)
  const setters = [result.setter].flat().map(asConfig)
  const without = (...names) =>
    setters.filter((s) => !names.includes(s.componentName))
  if (SETTERS[path]) return { ...result, setter: SETTERS[path] }
  // the docs of Ant Design Vue 1 call the name of a field an array
  const item =
    name !== 'childrenColumnName' && plainItem(row, runtimeProp, setters)
  if (item)
    return {
      ...result,
      setter: [
        ...plain(item),
        ...setters.filter((s) => s.componentName === 'FunctionSetter'),
      ],
    }
  if (ICONS?.slots?.test(path))
    return {
      ...result,
      setter: [...iconNode(ICONS.node), ...without('SlotSetter')],
    }
  if (ICONS && !ICONS.slots && !NOT_ICON.test(path)) {
    const type = row.type || ''
    if (
      ICONS.string &&
      setters[0].componentName === 'StringSetter' &&
      /icon(-?class)?$/i.test(name) &&
      (lib === 'element-ui' || /icon$/i.test(name))
    )
      return { ...result, setter: [ICONS.string, ...setters] }
    if (
      ICONS.node &&
      takesIconNode(name, row) &&
      /slot|node|element/i.test(type) &&
      !/^\s*(\(|function)/i.test(type)
    )
      return {
        ...result,
        setter: [
          ...iconNode(ICONS.node),
          ...without('SlotSetter', /^v-slot/.test(type) ? 'JsonSetter' : ''),
        ],
      }
  }
  return result
}

/** The setter of a slot. */
function slotSetter(spec, name, row) {
  const path = `${spec.componentName}.${name}`
  // a prop of the same meaning takes the name of an icon
  const named = ICONS?.string && camel(name) in spec.runtimeProps
  return ICONS?.node &&
    (ICONS.slots ? ICONS.slots.test(path) : takesIconNode(name, row)) &&
    !NOT_ICON.test(path) &&
    !named
    ? iconNode(ICONS.node)
    : SLOT
}

/** The state of a component: written into the page, it would not change any more. */
const STATE =
  /^(v-model(:.*)?|value|checked|open|visible|show|current|currentPage|activeId|mainActiveIndex)$/
/**
 * Props whose documented default depends on another prop, or is the name of
 * what the component makes up.
 */
const NO_DEFAULT =
  /LabelProp$|^(A?Calendar|A?DatePicker\w*)\.mode$|^(AStep|AStepsStep)\.status$|^ABadge\.title$|^VanCollapseItem\.name$|^Van(Field|Search)\.id$/

/** The documented default of `path` the settings pane may write into the page. */
function defaultOf(path, row, { setter, kind, types }) {
  const value = parseDefault(row.default, kind, types)
  if (
    STATE.test(path.slice(path.lastIndexOf('.') + 1)) ||
    NO_DEFAULT.test(path)
  )
    return
  if (typeof value !== 'string') return value
  const setters = [setter].flat().map(asConfig)
  if (setters.some((s) => s.props?.options?.some((o) => o.value === value)))
    return value
  const text = setters.some(
    (s) =>
      /^(String|Color|CIcon|RadioGroup|Select)Setter$/.test(s.componentName) &&
      !s.props?.component,
  )
  // identifiers (`Infinity`, `CircleClose`, `document.body`), formats, notes
  // (`inherit from color`) and `auto` for "not set"
  return text && !/^[A-Z]|^yyyy|[a-z]\.[a-z]|\w\s+\w|^auto$/.test(value)
    ? value
    : undefined
}

function setterOf(name, row, runtimeProp, path) {
  // an object whose fields have a table
  if (row.fields)
    return {
      setter: {
        componentName: 'ObjectSetter',
        props: {
          config: {
            items: row.fields.map((field) => ({
              name: field.name,
              title: propTitle(field, field.name),
              setter: setterFor(`${path}.${field.name}`, field.name, field)
                .setter,
            })),
          },
        },
      },
      kind: 'string',
      types: new Set(),
    }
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
    setters.push(takesColor(path, row) ? 'ColorSetter' : 'StringSetter')
  }
  if (types.has('number')) setters.push('NumberSetter')
  if (types.has('bool')) setters.push('BoolSetter')
  if (types.has('json')) setters.push('JsonSetter')
  if (types.has('function')) setters.push('FunctionSetter')
  if (types.has('slot') && (L.react || !setters.length)) setters.push(SLOT)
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
  {
    antd4: { 'tree-select': { treenode: 'TreeSelectNode' } },
    // the props of one type of the component
    vant2: {
      calendar: {
        poppable: 'Calendar',
        range: 'Calendar',
        multiple: 'Calendar',
      },
      'datetime-picker': {
        datepicker: 'DatetimePicker',
        timepicker: 'DatetimePicker',
      },
    },
    vant4: {
      calendar: {
        calendarpoppable: 'Calendar',
        calendarrange: 'Calendar',
        calendarmultiple: 'Calendar',
      },
    },
    'element-ui': { statistic: { statisticcountdown: 'Statistic' } },
    'element-plus': { 'tree-select': { own: 'TreeSelect' } },
  }[lib] ?? {}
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
  const path = `${spec.componentName}.${row.name}`
  const result = setterFor(path, row.name, row)
  const prop = {
    name: row.name,
    title: propTitle(row, row.name),
    setter: result.setter,
    supportVariable: true,
  }
  const dv = defaultOf(path, row, result)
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
    // the events and slots after the fields of an object are not theirs
    if (s.kind === 'props') lastKey = key
    const componentName = L.react
      ? found.exportName + (found.subName ? `.${found.subName}` : '')
      : L.prefix +
        found.exportName.replace(
          new RegExp('^' + (L.exportPrefix || '\\0')),
          '',
        ) +
        (found.subName && !found.service ? found.subName.replace('.', '') : '')
    let spec = specs.get(componentName)
    if (!spec) {
      const isMain =
        (!found.subName || found.service) &&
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
        title: s.title?.[0] ?? (isMain ? pageZh : `${pageZh} ${subTitle}`),
        titleEn: s.title?.[1] ?? (isMain ? pageEn : `${pageEn} ${subTitle}`),
        // the page intro describes its main component; without an English
        // one the English text is the title, never the Chinese intro
        intro:
          isMain && (page.introZh || page.introEn)
            ? {
                zh: page.introZh || page.introEn,
                en: page.introEn || docTitleEn || componentName,
              }
            : s.intro,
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
              ? antd4Types[page.category ?? page.page] || OTHERS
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
              setter: slotSetter(spec, propName, row),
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
        const path = `${spec.componentName}.${model || target}`
        const { setter, kind } = setterFor(path, target, row, rp)
        const prop = {
          name: model || target,
          title: propTitle(row, model || target),
          setter,
          supportVariable: true,
        }
        const dv = defaultOf(path, row, { setter, kind })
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
          // a scoped default slot customizes rendering, it does not hold children;
          // others are a toolbar (Vant 2 pickers), a template or a part of the layout
          if (
            !/参数|scope|\{|params|parameter|顶部栏|模板|layout/i.test(
              row.desc + row.type,
            )
          )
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
          setter: slotSetter(spec, name, row),
        })
      }
    }
  }
}

// ---------- nesting, modals, snippets ----------
const CHILD =
  /(Item|Option|OptGroup|Pane|Panel|Step|Col|Column|Tab|Link|Meta|Node|Button|Anchor|Swipe|SubMenu|Submenu|ItemGroup|Divider)$/
/** Named like a child, but placed on its own. */
const STANDALONE =
  /^A?(Skeleton\.?(Button|Node)|Cascader\.?Panel|Dropdown\.?Button|Typography\.?Link)$|^ElCascaderPanel$/
/** Children of the group of their main component only. */
const GROUP_CHILD = /(Radio|Checkbox)\.?Button$/
/** Parents other than the main component of the docs page. */
const PARENTS = {
  AListItemMeta: ['AListItem'],
  ACardGrid: ['ACard'],
  ALayoutHeader: ['ALayout'],
  ALayoutContent: ['ALayout'],
  ALayoutFooter: ['ALayout'],
}
/** Components living in a slot of their main component: no parent rule. */
const SLOT_CHILD = /(DropdownMenu)$/
for (const spec of specs.values()) {
  const siblings = [...specs.values()].filter(
    (o) => o !== spec && o.page === spec.page,
  )
  const main = siblings.find((o) => o.isMain)
  const containers = siblings.filter(
    (o) =>
      (o.isMain && !GROUP_CHILD.test(spec.componentName)) ||
      /(Group|SubMenu|Submenu|ItemGroup)$/.test(o.componentName),
  )
  const child =
    CHILD.test(spec.componentName) &&
    !STANDALONE.test(spec.componentName) &&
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
  spec.parents = PARENTS[spec.componentName] ?? spec.parents
  spec.isModal =
    /(Dialog|Drawer|Modal|Popup|ActionSheet|ShareSheet|ImagePreview|Overlay|Tour|Sku)$/.test(
      spec.componentName,
    )
}

const CLICKABLE = /(Button|Link|Tag)$/
/** Named like one, but emits no click. */
const NOT_CLICKABLE = /^(AAnchorLink|ATagCheckableTag|ASkeletonButton)$/
function metaOf(spec) {
  // Vue docs leave out the native click; React events are all documented
  if (
    !L.react &&
    (CLICKABLE.test(spec.componentName) || spec.local) &&
    !NOT_CLICKABLE.test(spec.componentName) &&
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
  if (isContainer(lib, spec.componentName)) component.isContainer = true
  if (recipes.NO_PLACEHOLDER[lib]?.[spec.componentName])
    component.noPlaceholder = true
  if (spec.isModal) component.isModal = true
  // without a rule the engine lets only `Radio` into `Radio.Group`
  const single = /^(.+)\.Group$/.exec(spec.componentName)?.[1]
  const children = [...specs.values()]
    .filter((o) => o.parents?.includes(spec.componentName))
    .map((o) => o.componentName)
  if (spec.parents?.length)
    component.nestingRule = { parentWhitelist: spec.parents }
  // without a rule the engine restricts `Skeleton.Node` to `Skeleton`
  else if (/\.Node$/.test(spec.componentName)) component.nestingRule = {}
  else if (single && children.length)
    component.nestingRule = { childWhitelist: [single, ...children] }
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
    // an icon that another component holds: the snippet is that one's
    snippets:
      spec.local && !spec.isMain
        ? []
        : [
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
function reactPropsSource(list, src) {
  const imports = (from) =>
    [
      ...new Set(list.filter((s) => s.local === from).map((s) => s.exportName)),
    ].sort()
  const lines = [
    '// Generated by scripts/materials/generate.cjs: the prop and event names of',
    `// the metas, type-checked against ${L.pkg} (pnpm lint:type).`,
    // the props of a function or class component, without React's constraint
    'type Keys<T> = T extends (props: infer P, ...rest: any[]) => any ? keyof P : T extends new (props: infer P, ...rest: any[]) => any ? keyof P : never',
    `import { ${imports().join(', ')} } from '${L.pkg}'`,
    ...[...new Set(list.map((s) => s.local).filter(Boolean))].map(
      (local) =>
        `import { ${imports(local).join(', ')} } from '${src}${local.slice(1)}'`,
    ),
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
  const { text, at } = reactPropsSource(list, './src')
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
const icon = [...specs.values()].find((spec) => spec.local === './icon')
if (icon) {
  icon.props.find((p) => p.name === L.icons.prop).supportVariable = false
  // the icons forward the events of their element, which the docs leave out
  if (L.react)
    reactRow(icon, {
      name: 'onClick',
      desc: '点击时触发',
      descEn: 'Triggered on click',
    })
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
    writeFileSync(
      join(dir, 'tests', 'props.ts'),
      reactPropsSource(out, '../src').text,
    )
  } else writeVueEntry(out)
  // code generation: the exports the icon component can name
  if (icon)
    writeFileSync(
      join(dir, 'src', 'codegen.json'),
      JSON.stringify({
        [icon.componentName]: {
          package: L.icons.pkg,
          exportProp: L.icons.prop,
          exportNames: Object.keys(req(L.icons.pkg))
            .filter((name) => L.icons.names.test(name))
            .sort(),
        },
      }),
    )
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
  const names = [
    ...new Set(list.filter((s) => !s.local).map((s) => s.exportName)),
  ].sort()
  const lines = [
    `export { ${names.join(', ')} } from '${L.pkg}'`,
    ...list
      .filter((s) => s.local)
      .map((s) => `export { ${s.componentName} } from '${s.local}'`),
    '',
  ]
  writeFileSync(join(dir, 'src', 'index.ts'), lines.join('\n'))
}

function writeVueEntry(out) {
  const top = out.filter((s) => !s.subName && !s.local)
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
    ...out
      .filter((s) => s.local)
      .map((s) => `export { ${s.componentName} } from '${s.local}'`),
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
