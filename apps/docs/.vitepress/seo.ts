import type { HeadConfig, TransformContext } from 'vitepress'

export const SITE_URL = 'https://lowcode-engine-docs.pages.dev/'
export const SITE_NAME = 'LowCode Engine'

const IMAGE = {
  url: `${SITE_URL}guide/overview.png`,
  width: '1280',
  height: '760',
  alt: '低代码引擎的设计器界面',
}

const MAX_LENGTH = 160

/** For the pages whose first paragraph does not say what they are about. */
export const DESCRIPTIONS: Record<string, string> = {
  'api/config.md': '创建引擎时传入的配置项：类型、默认值和说明。',
  'api/engine.md':
    '@cdlab996/lowcode-engine 导出的函数和类型，以及引擎实例的成员。',
  'api/events.md': '事件、命令和快捷键的 API：订阅、触发、注册和执行。',
  'api/index.md': '低代码引擎的 API 总览：引擎实例和插件上下文有哪些成员。',
  'api/material.md': '物料的 API：加载资产包，读取和修改组件描述。',
  'api/plugins.md': '插件的 API：注册插件，以及插件的定义和上下文。',
  'api/props.md': '属性的 API：读写、删除节点的属性，处理插槽。',
  'api/selection.md': '选区和历史的 API：选中节点，撤销和重做。',
  'api/setters.md': '设置器和字段的 API：注册设置器，读写设置面板里的字段。',
  'api/workbench.md': '工作台的 API：添加面板和按钮，打开和关闭面板。',
  'faq.md':
    '低代码引擎的常见问题：设计器空白、组件不显示、数据不更新、出码报错等怎么解决。',
  'setters/choice.md':
    '用来选择的设置器：开关、单选、下拉、颜色和图标，存什么值，怎么配置。',
  'setters/code.md': '插槽、函数和变量的设置器：存什么值，怎么配置。',
  'setters/list.md': '编辑列表和对象的设置器：存什么值，怎么配置。',
  'setters/text.md': '输入文本和数字的设置器：存什么值，怎么配置。',
}

/** Sections with pages of the same name, for their titles. */
export const SECTION_TITLES: Record<string, string> = {
  api: 'API',
  design: '设计原理',
  protocol: '协议',
  setters: '设置器',
}

export function pageUrl(relativePath: string): string {
  return SITE_URL + relativePath.replace(/(^|\/)index\.md$|\.md$/, '$1')
}

/** The first paragraph of a page as plain text, for its description. */
export function summary(source: string): string {
  const paragraph = source
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^(```+|:::+)[\s\S]*?^\1$/gm, '')
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .find((block) => block && !/^(#|!\[|<|\||>|[-*] |\d+\. |\*{3})/.test(block))
  if (!paragraph) return ''

  const text = paragraph
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    // Code first, as it may hold `<` and `*`
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith('`')
        ? part.slice(1, -1)
        : part.replace(/<[^>]+>/g, '').replaceAll('**', ''),
    )
    .join('')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/[：:]$/, '。')
  return text.length > MAX_LENGTH ? `${text.slice(0, MAX_LENGTH - 1)}…` : text
}

/** The canonical address and the card of a shared link. */
export function pageHead({
  page,
  pageData,
  title,
  description,
}: TransformContext): HeadConfig[] {
  if (page === '404.md')
    return [['meta', { name: 'robots', content: 'noindex' }]]

  const url = pageUrl(pageData.relativePath)
  const home = pageData.relativePath === 'index.md'
  const property = (name: string, content: string): HeadConfig => [
    'meta',
    { property: name, content },
  ]
  const head: HeadConfig[] = [
    ['link', { rel: 'canonical', href: url }],
    property('og:type', home ? 'website' : 'article'),
    property('og:site_name', SITE_NAME),
    property('og:locale', 'zh_CN'),
    property('og:url', url),
    property('og:title', title),
    property('og:description', description),
    property('og:image', IMAGE.url),
    property('og:image:width', IMAGE.width),
    property('og:image:height', IMAGE.height),
    property('og:image:alt', IMAGE.alt),
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ]
  if (home) {
    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        alternateName: '低代码引擎',
        url,
        inLanguage: 'zh-CN',
      }),
    ])
  }
  return head
}
