import { spawnSync } from 'node:child_process'
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const SCRIPTS = resolve(import.meta.dirname, '../../../../scripts/materials')

/** The scripts read the docs cache next to them: a copy has its own. */
let root: string

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'docs-parse-'))
  cpSync(SCRIPTS, join(root, 'scripts/materials'), { recursive: true })
})

afterEach(() => {
  rmSync(root, { recursive: true, force: true })
})

interface Row {
  name: string
  default: string
  desc: string
  descEn: string
}

/** The tables parse.cjs reads of a doc page: `[heading, kind, row names]`. */
function parse(lib: string, zh: string, en = zh, html = '') {
  const dir = join(root, '.cache/material-docs', lib)
  const files = {
    'page.md': zh,
    'en/page.md': en,
    'zh/page.html': html,
    'nav.config.json': '{"en-US":[]}',
    'component.json': '{}',
    'vant.config.mjs': '',
  }
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true })
    writeFileSync(join(dir, name), text)
  }
  const { status, stderr } = spawnSync(
    process.execPath,
    [join(root, 'scripts/materials/parse.cjs'), lib],
    { encoding: 'utf8' },
  )
  expect(stderr).toBe('')
  expect(status).toBe(0)
  const [page] = JSON.parse(readFileSync(join(dir, 'parsed.json'), 'utf8'))
  const sections: { heading: string; kind: string; rows: Row[] }[] =
    page.sections
  return {
    rows: sections.flatMap((s) => s.rows),
    tables: sections.map((s) => [
      s.heading,
      s.kind,
      s.rows.map((row) => row.name),
    ]),
  }
}

const table = (header: string, ...rows: string[]) =>
  [
    `| ${header} |`,
    `|${' --- |'.repeat(header.split('|').length)}`,
    ...rows.map((row) => `| ${row} |`),
    '',
  ].join('\n')
const PROPS = '参数 | 说明 | 类型 | 默认值'
const PROPS_EN = 'Property | Description | Type | Default'

describe('the tables parse.cjs reads', () => {
  it('reads the tables headed 成员 as props', () => {
    const { tables, rows } = parse(
      'antd4',
      `## API\n\n${table('成员 | 说明 | 类型 | 默认值', 'min | 最小值 | number | 0')}`,
      `## API\n\n${table(PROPS_EN, 'min | Minimum | number | 0')}`,
    )
    expect(tables).toEqual([['API', 'props', ['min']]])
    expect(rows[0].descEn).toBe('Minimum')
  })

  it('reads props with a v-model or a version as props, not methods', () => {
    const { tables } = parse(
      'antd4',
      `### Tag.CheckableTag\n\n${table(PROPS, 'checked(v-model) | 选中 | boolean | false')}`,
    )
    expect(tables).toEqual([
      ['Tag.CheckableTag', 'props', ['checked(v-model)']],
    ])
    const plus = parse(
      'element-plus',
      [
        '### Attributes',
        table(
          'Name | Description | Type | Default',
          'mode ^(2.13.1) | a | b | c',
        ),
        '### Slots',
        table('Name | Description', 'prefix ^(2.8.4) | a'),
      ].join('\n\n'),
    )
    expect(plus.tables.map(([, kind]) => kind)).toEqual(['props', 'slots'])
  })

  it('reads methods as methods', () => {
    const { tables } = parse(
      'antd4',
      `### Carousel\n\n${table('名称 | 描述', 'goTo(slide, animate) | 切换', 'next() | 下一页')}`,
    )
    expect(tables.map(([, kind]) => kind)).toEqual(['methods'])
  })

  it('reads callbacks under a methods heading as events', () => {
    const { tables, rows } = parse(
      'antd1',
      `## 方法\n\n${table('名称 | 描述 | 类型 | 默认值', 'close | 关闭的回调 | function(e) | 无')}`,
      `## Methods\n\n${table('Name | Description | Type | Default', 'close | Closing callback | function(e) | -')}`,
    )
    expect(tables).toEqual([['方法', 'events', ['close']]])
    expect(rows[0].descEn).toBe('Closing callback')
  })

  it('reads the props of one type of the component, without their defaults', () => {
    const { tables, rows } = parse(
      'antd4',
      [
        '## API',
        table(PROPS, 'percent | 百分比 | number | 0'),
        '### `type="circle"`',
        table(PROPS, 'strokeWidth | 宽度 | number | 6'),
        '### type="dashboard"',
        table(PROPS, 'gapDegree | 缺口 | number | 75'),
        '### 类型 type',
        table(PROPS, 'key | a | number | 1'),
      ].join('\n\n'),
    )
    expect(tables).toEqual([
      ['API', 'props', ['percent']],
      ['API', 'props', ['strokeWidth']],
      ['API', 'props', ['gapDegree']],
    ])
    expect(rows.map((row) => row.default)).toEqual(['0', '', ''])
  })

  it('leaves out the tables of config objects, rules and values', () => {
    const { tables } = parse(
      'antd1',
      [
        '## API',
        table(PROPS, 'showSearch | 搜索 | object | -'),
        table(PROPS, 'render | 渲染 | function: vNode | -'),
        '### 校验规则',
        table(PROPS, 'max | 最大长度 | number | -'),
        '### 图片填充模式',
        table('名称 | 含义', 'contain | 缩放'),
        '### 回调参数',
        table('参数名 | 说明 | 类型', 'file | 文件 | object'),
        '### props',
        table(PROPS, 'disabled | 禁用的字段 | string | -'),
      ].join('\n\n'),
    )
    expect(tables).toEqual([['API', 'props', ['showSearch']]])
  })

  it('reads the default slot and the scoped slots of element-ui', () => {
    const { tables } = parse(
      'element-ui',
      [
        '### Form-Item Slot',
        table('name | 说明', '— | 内容', 'label | 标签'),
        '### Form-Item Scoped Slot',
        table('name | 说明', 'error | 校验信息'),
        '### Events',
        table('事件名 | 说明', '— | 无'),
      ].join('\n\n'),
    )
    expect(tables).toEqual([
      ['Form-Item Slot', 'slots', ['default', 'label']],
      ['Form-Item Slot', 'slots', ['error']],
      ['Events', 'events', []],
    ])
  })

  it('drops the version of a name', () => {
    const { tables } = parse(
      'vant4',
      `### Slots\n\n${table('名称 | 说明', 'loading `v2.10.1` | 加载', 'footer-v | 底部')}`,
    )
    expect(tables).toEqual([['Slots', 'slots', ['loading', 'footer-v']]])
  })

  it('reads the Chinese tables of element-plus', () => {
    const en = [
      '### Drawer Attributes',
      table(
        'Name | Description | Type | Default',
        'size ^(2.1.0) | Size | a | b',
      ),
      '### Events',
      table('Name | Description', 'open | Triggered on open'),
    ].join('\n\n')
    const zh = (id: string, heading: string, name: string, desc: string) =>
      `<h3 id="${id}">${heading} <a href="#${id}">\u200b</a></h3><div class="vp-table"><table><tr><td>${name}</td><td>${desc}</td></tr></table></div>`
    const { rows } = parse(
      'element-plus',
      en,
      en,
      zh('a', 'Drawer 属性', 'size <span class="vp-tag">2.1.0</span>', '尺寸') +
        '<h3 id="c">其他</h3><p></p>' +
        zh('b', '事件', 'open', '打开时触发'),
    )
    expect(rows.map((row) => [row.desc, row.descEn])).toEqual([
      ['尺寸', 'Size'],
      ['打开时触发', 'Triggered on open'],
    ])
  })
})
