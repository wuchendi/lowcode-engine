import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { DefaultTheme } from 'vitepress'
import { defineConfig } from 'vitepress'
// Written by `pnpm reference`
import reference from '../reference/typedoc-sidebar.json' with { type: 'json' }
import { apiTables } from './api-tables.ts'
import { readApi } from './api-types.ts'
import { apiSections, sections } from './sections.ts'
import {
  DESCRIPTIONS,
  pageHead,
  SECTION_TITLES,
  SITE_NAME,
  SITE_URL,
  summary,
} from './seo.ts'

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
  title: SITE_NAME,
  description: '搭 React、Vue 3 和 Vue 2.7 页面的低代码引擎',
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
  ],
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: SITE_URL },
  srcExclude: ['snippets/**', 'README.md'],
  markdown: {
    config: (md) => apiTables(md, readApi().types),
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: '低代码引擎' },
    siteTitle: false,
    nav: [
      {
        text: '文档',
        link: '/start/introduction',
        activeMatch:
          '^/(start|guide|page-code|extend|setters|materials|run|design|protocol|faq)',
      },
      { text: '教程', link: '/tutorial/table', activeMatch: '^/tutorial/' },
      { text: 'API', link: '/api/', activeMatch: '^/(api|reference)/' },
      {
        text: '迁移',
        link: '/migration/from-1x',
        activeMatch: '^/migration/',
      },
      { text: '设计器', link: 'https://lowcode-engine.pages.dev/' },
    ],
    sidebar: {
      '/api/': apiSections,
      '/reference/': [
        { text: '返回中文 API', link: '/api/' },
        { text: '接口', ...group('api') },
        { text: '模型', ...group('model') },
        { text: '类型', ...group('type') },
      ],
      '/': sections.map((section) => ({ ...section, collapsed: false })),
    },
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: {
      text: '最近更新',
      formatOptions: { dateStyle: 'medium', forceLocale: true },
    },
    footer: {
      message:
        '基于 <a href="https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE" target="_blank">AGPL-3.0</a> 协议开源',
      copyright:
        'Copyright © 2026-present <a href="https://github.com/WuChenDi" target="_blank">wudi</a>',
    },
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
  transformPageData(page, { siteConfig }) {
    const section = SECTION_TITLES[page.relativePath.split('/')[0]]
    if (section) page.titleTemplate = `:title | ${section} | ${SITE_NAME}`
    // Generated: there is no file to edit
    if (page.relativePath.startsWith('reference/')) {
      page.frontmatter.editLink = false
      page.description ||= `${page.title}，${SITE_NAME} 的类型参考（英文）。`
    } else {
      page.description ||=
        DESCRIPTIONS[page.relativePath] ??
        summary(readFileSync(join(siteConfig.srcDir, page.filePath), 'utf8'))
    }
  },
  transformHead: pageHead,
})
