import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-types'

const i18n = (zh: string, en: string) => ({
  type: 'i18n',
  'zh-CN': zh,
  'en-US': en,
})

const svg = (width: number, height: number, content: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`,
  )}`

/** The screenshot of a card: line art. */
const art = (content: string) =>
  svg(
    56,
    56,
    `<g fill="none" stroke="#5c6b7f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${content}</g>`,
  )

/** The screenshot of a card: a text. */
const letters = (text: string, size: number, weight = 400) =>
  svg(
    56,
    56,
    `<text x="28" y="28" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="${size}" font-weight="${weight}" fill="#5c6b7f">${text}</text>`,
  )

const prop = (
  name: string,
  zh: string,
  en: string,
  setter: string | object = 'StringSetter',
) => ({ name, title: i18n(zh, en), setter, supportVariable: true })

const TEXT = prop('children', '文本内容', 'Text')
const SRC = prop('src', '地址', 'URL')
const PLAYER = [
  prop('controls', '显示控件', 'Show controls', 'BoolSetter'),
  prop('loop', '循环播放', 'Loop playback', 'BoolSetter'),
]

/** Events of one word: React and Vue spell the others differently. */
const EVENTS = {
  onClick: i18n('点击时触发', 'Triggered on click'),
  onLoad: i18n('加载完成时触发', 'Triggered when loaded'),
  onError: i18n('加载失败时触发', 'Triggered when loading fails'),
  onPlay: i18n('开始播放时触发', 'Triggered when playback starts'),
  onPause: i18n('暂停播放时触发', 'Triggered when playback pauses'),
  onEnded: i18n('播放结束时触发', 'Triggered when playback ends'),
}
const PLAYER_EVENTS: (keyof typeof EVENTS)[] = [
  'onClick',
  'onPlay',
  'onPause',
  'onEnded',
  'onError',
]

const GROUP = i18n('基础组件', 'Basic components')
const BASIC = i18n('基础元素', 'Basic elements')
const MEDIA = i18n('媒体元素', 'Media elements')

interface Element {
  name: string
  /** Chinese and English. */
  title: [string, string]
  screenshot: string
  props?: object[]
  events?: (keyof typeof EVENTS)[]
  isContainer?: boolean
  /** Props of an inserted element. */
  initial?: object
}

const element = (
  category: object,
  {
    name,
    title,
    screenshot,
    props = [],
    events = ['onClick'],
    isContainer = false,
    initial = {},
  }: Element,
) => ({
  componentName: name,
  title: i18n(...title),
  group: GROUP,
  category,
  configure: {
    props,
    supports: {
      style: true,
      className: true,
      events: events.map((event) => ({
        name: event,
        description: EVENTS[event],
        template: `${event}(event, extParams) {\n  console.log('${event}', event)\n}`,
      })),
      loop: true,
      condition: true,
    },
    component: { isContainer },
  },
  snippets: [
    {
      title: i18n(...title),
      screenshot,
      schema: { componentName: name, props: initial },
    },
  ],
})

/** The libraries' resets leave headings as body text: they carry their size. */
const HEADINGS: [zh: string, fontSize: string][] = [
  ['一级标题', '32px'],
  ['二级标题', '28px'],
  ['三级标题', '24px'],
  ['四级标题', '20px'],
  ['五级标题', '16px'],
  ['六级标题', '14px'],
]

const IMAGE = svg(
  200,
  120,
  '<rect width="200" height="120" fill="#e8ecf1"/><circle cx="70" cy="42" r="10" fill="#a9b4c2"/><path d="M40 95l35-35 22 22 30-34 35 47z" fill="#a9b4c2"/>',
)
const POSTER = svg(
  320,
  180,
  '<rect width="320" height="180" fill="#2b3442"/><circle cx="160" cy="80" r="28" fill="#fff" fill-opacity=".85"/><path d="M152 66v28l22-14z" fill="#2b3442"/>',
)
const DOCUMENT = `data:text/html;charset=utf-8,${encodeURIComponent('<p>嵌入网页</p>')}`

const FRAME = '<rect x="6" y="10" width="44" height="36" rx="4"/>'

const basicElements: Element[] = [
  {
    name: 'div',
    title: ['容器', 'Container'],
    screenshot: art(
      '<rect x="6" y="10" width="44" height="36" rx="4" stroke-dasharray="5 5"/>',
    ),
    isContainer: true,
  },
  {
    name: 'span',
    title: ['文本', 'Text'],
    screenshot: letters('T', 34),
    props: [TEXT],
    initial: { children: '文本内容' },
  },
  ...HEADINGS.map(
    ([zh, fontSize], i): Element => ({
      name: `h${i + 1}`,
      title: [zh, `Heading ${i + 1}`],
      screenshot: letters(`H${i + 1}`, 34 - i * 3, 700),
      props: [TEXT],
      initial: {
        children: zh,
        style: { fontSize, fontWeight: 600, margin: '0 0 12px' },
      },
    }),
  ),
  {
    name: 'p',
    title: ['段落', 'Paragraph'],
    screenshot: art('<path d="M8 14h40M8 24h40M8 34h40M8 44h24"/>'),
    props: [TEXT],
    initial: { children: '这是一段文本内容。' },
  },
  {
    name: 'img',
    title: ['图片', 'Image'],
    screenshot: art(
      `${FRAME}<circle cx="18" cy="21" r="4"/><path d="M6 42l14-12 9 8 9-11 12 13"/>`,
    ),
    props: [SRC, prop('alt', '替代文本', 'Alternative text')],
    events: ['onClick', 'onLoad', 'onError'],
    initial: { src: IMAGE, alt: '图片' },
  },
  {
    name: 'a',
    title: ['链接', 'Link'],
    screenshot: art(
      '<path d="M24 32a9 9 0 0 0 13 1l7-7a9 9 0 0 0-13-13l-4 4M32 24a9 9 0 0 0-13-1l-7 7a9 9 0 0 0 13 13l4-4"/>',
    ),
    props: [
      TEXT,
      prop('href', '链接地址', 'Link URL'),
      prop('target', '打开方式', 'Open in', {
        componentName: 'SelectSetter',
        props: {
          options: ['_self', '_blank', '_parent', '_top'].map((value) => ({
            title: value,
            value,
          })),
          hasClear: true,
        },
      }),
    ],
    initial: { href: '#', children: '链接' },
  },
]

const mediaElements: Element[] = [
  {
    name: 'video',
    title: ['视频', 'Video'],
    screenshot: art(`${FRAME}<path d="M23 20v16l13-8z"/>`),
    props: [SRC, prop('poster', '封面地址', 'Poster URL'), ...PLAYER],
    events: PLAYER_EVENTS,
    initial: {
      poster: POSTER,
      controls: true,
      style: { width: '320px', height: '180px' },
    },
  },
  {
    name: 'audio',
    title: ['音频', 'Audio'],
    screenshot: art(
      '<circle cx="16" cy="42" r="6"/><circle cx="40" cy="38" r="6"/><path d="M22 42V14l24-4v28"/>',
    ),
    props: [SRC, ...PLAYER],
    events: PLAYER_EVENTS,
    initial: { controls: true, style: { width: '300px', height: '54px' } },
  },
  {
    name: 'iframe',
    title: ['嵌入网页', 'Embedded page'],
    screenshot: art(
      `${FRAME}<path d="M6 19h44M12 14.5h.1M17 14.5h.1M22 14.5h.1"/>`,
    ),
    props: [SRC, prop('title', '标题', 'Title')],
    events: ['onLoad'],
    initial: {
      src: DOCUMENT,
      title: '嵌入网页',
      style: { width: '100%', height: '240px' },
    },
  },
  {
    name: 'HtmlContent',
    title: ['HTML 内容', 'HTML content'],
    screenshot: art(
      '<path d="M18 16L6 28l12 12M38 16l12 12-12 12M32 10l-8 36"/>',
    ),
    props: [prop('html', 'HTML 代码', 'HTML code', 'TextAreaSetter')],
    events: ['onLoad'],
    initial: {
      html: '<p>HTML 内容</p>',
      style: { width: '100%', height: '160px' },
    },
  },
]

const baseElements = [
  ...basicElements.map((item) => element(BASIC, item)),
  ...mediaElements.map((item) => element(MEDIA, item)),
]

/**
 * A runtime's assets with the basic and media elements, the first group of
 * the components pane. The renderers of every runtime render them without a
 * library: native tags and the built-in `HtmlContent`.
 */
export function withBaseElements(
  assets: IPublicTypeAssetsJson,
): IPublicTypeAssetsJson {
  const { components, sort } = assets
  return {
    ...assets,
    components: [...baseElements, ...components],
    sort: {
      ...sort,
      groupList: [GROUP, ...(sort?.groupList ?? [])],
      categoryList: [BASIC, MEDIA, ...(sort?.categoryList ?? [])],
    },
  } as unknown as IPublicTypeAssetsJson
}
