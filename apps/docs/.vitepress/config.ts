import type { DefaultTheme } from 'vitepress'
import { defineConfig } from 'vitepress'
// Written by `pnpm reference`
import reference from '../reference/typedoc-sidebar.json' with { type: 'json' }
import { sections } from './sections.ts'

/** The pages of a module of the reference, without the level of their kinds. */
function group(name: string): DefaultTheme.SidebarItem {
  const module = (reference as DefaultTheme.SidebarItem[]).find(
    (item) => item.text === name,
  )
  return {
    collapsed: name !== 'api',
    items: module?.items?.flatMap((kind) => kind.items ?? []),
  }
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'LowCode Engine',
  description: '搭 React、Vue 3 和 Vue 2.7 页面的低代码引擎',
  cleanUrls: true,
  srcExclude: ['snippets/**', 'README.md'],
  themeConfig: {
    nav: [
      ...sections.map(({ text, items }) => ({ text, link: items[0].link })),
      { text: '参考', link: '/reference/' },
      { text: '设计器', link: 'https://lowcode-engine.pages.dev/' },
    ],
    sidebar: {
      '/reference/': [
        { text: '接口', ...group('api') },
        { text: '模型', ...group('model') },
        { text: '类型', ...group('type') },
      ],
      '/': sections,
    },
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    notFound: {
      title: '没有这个页面',
      quote: '',
      linkText: '回到首页',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // The default splits at spaces, which Chinese has none of
            tokenize: (text) =>
              Array.from(
                new Intl.Segmenter('zh', { granularity: 'word' }).segment(text),
              )
                .filter(({ isWordLike }) => isWordLike)
                .map(({ segment }) => segment),
          },
        },
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有结果',
            resetButtonTitle: '清空',
            displayDetails: '显示详情',
            backButtonTitle: '返回',
            footer: {
              selectText: '打开',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wuchendi/lowcode-engine' },
    ],
    editLink: {
      pattern:
        'https://github.com/wuchendi/lowcode-engine/edit/main/apps/docs/:path',
      text: '修改这一页',
    },
  },
  transformPageData(page) {
    // Generated: there is no file to edit
    if (page.relativePath.startsWith('reference/')) {
      page.frontmatter.editLink = false
    }
  },
})
