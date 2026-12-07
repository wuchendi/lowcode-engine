// @vitest-environment jsdom

import * as React from 'react'
import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { MaterialPackage } from '../src'
import { generateProject } from '../src'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const packages: MaterialPackage[] = [
  {
    package: '@cdlab996/lowcode-materials-antd',
    codegen: {
      exports: {
        Button: { package: 'antd', exportName: 'Button' },
        Card: { package: 'antd', exportName: 'Card' },
        Tag: { package: 'other-lib', exportName: 'Tag' },
      },
      styles: [],
      dependencies: { antd: '6.7.2', 'other-lib': '^1.0.0' },
    },
  },
]

const project = {
  version: '1.0.0',
  componentsMap: [],
  componentsTree: [
    {
      componentName: 'Page',
      fileName: 'home',
      props: {},
      children: [
        {
          componentName: 'Card',
          props: {
            extra: {
              type: 'JSSlot',
              value: [{ componentName: 'Button', props: {} }],
            },
          },
          children: [{ componentName: 'info', props: {} }],
        },
      ],
    },
    { componentName: 'Page', fileName: '/user/list', props: {}, children: [] },
    {
      componentName: 'Block',
      fileName: 'info',
      props: {},
      children: [{ componentName: 'div', props: {} }],
    },
  ],
} as never

describe('generateProject (React)', async () => {
  const { files } = await generateProject(project, {
    framework: 'react',
    packages,
  })

  it('writes a Vite + React project with one file per page and block', () => {
    expect(Object.keys(files).sort()).toEqual(
      [
        'README.md',
        'index.html',
        'package.json',
        'pnpm-workspace.yaml',
        'src/components/info.jsx',
        'src/lowcode/data-source.js',
        'src/lowcode/index.js',
        'src/lowcode/project.js',
        'src/main.jsx',
        'src/pages/home.jsx',
        'src/pages/user-list.jsx',
        'vite.config.js',
      ].sort(),
    )
  })

  it('depends on React 19, the router and the libraries the schema uses', () => {
    const pkg = JSON.parse(files['package.json'])
    expect(pkg.dependencies).toEqual({
      antd: '6.7.2',
      react: '^19.3.1',
      'react-dom': '^19.3.1',
      'react-router': '^8.5.3',
    })
    expect(pkg.devDependencies).toEqual({
      '@vitejs/plugin-react': '^6.3.0',
      vite: '^8.0.0',
    })
    expect(files['vite.config.js']).toContain(
      "import react from '@vitejs/plugin-react'",
    )
    expect(files['vite.config.js']).toContain('plugins: [react()]')
  })

  it('routes the pages by file name', () => {
    const main = files['src/main.jsx']
    expect(main).toContain("import { createRoot } from 'react-dom/client'")
    expect(main).toContain(
      "import { HashRouter, Route, Routes } from 'react-router'",
    )
    expect(main).toContain("import Home from './pages/home.jsx'")
    expect(main).toContain("import UserList from './pages/user-list.jsx'")
    expect(main).toContain('<Route path="/" element={<Home />} />')
    expect(main).toContain('<Route path="/home" element={<Home />} />')
    expect(main).toContain('<Route path="/user-list" element={<UserList />} />')
    // antd 6 needs no style import
    expect(main).not.toMatch(/import '[^']+\.css'/)
    expect(files['index.html']).toContain('<div id="root"></div>')
    expect(files['index.html']).toContain('src="/src/main.jsx"')
  })

  it('renders a single page without the router', async () => {
    const one = {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [
        { componentName: 'Page', fileName: 'index', props: {}, children: [] },
      ],
    } as never
    const { files } = await generateProject(one, {
      framework: 'react',
      packages,
    })
    expect(JSON.parse(files['package.json']).dependencies).not.toHaveProperty(
      'react-router',
    )
    expect(files['src/main.jsx']).not.toContain('react-router')
    expect(files['src/main.jsx']).toContain('<Index />')
  })

  it('writes function components for pages and blocks', () => {
    expect(files['src/pages/home.jsx']).toContain(
      'export default function Home(',
    )
    expect(files['src/components/info.jsx']).toContain(
      'export default function Info(',
    )
  })

  it('copies the data source core and the React page context', () => {
    expect(files['src/lowcode/index.js']).toContain(
      "import { createDataSourceManager } from './data-source'",
    )
    expect(files['src/lowcode/index.js']).toContain('export function usePage(')
    expect(files['src/lowcode/data-source.js']).toContain(
      'createDataSourceManager',
    )
    expect(files['src/lowcode/project.js']).toContain('export const utils')
  })

  it('formats JSX files', async () => {
    const { files, warnings } = await generateProject(project, {
      framework: 'react',
      packages,
      format: true,
    })
    expect(warnings).toEqual([])
    expect(files['src/main.jsx']).toContain(
      "import { createRoot } from 'react-dom/client';",
    )
  })

  describe('src/lowcode', () => {
    /** The generated runtime, evaluated with this React. */
    function runtime() {
      const module = (source: string) =>
        source.replace(/^export (\{[^}]*\};?)?/gm, '')
      const code = [
        module(files['src/lowcode/data-source.js']),
        module(files['src/lowcode/index.js'])
          .replace(
            /^import \{[^}]*\} from 'react'/m,
            'const { useCallback, useEffect, useReducer, useRef, useState: useReactState } = React',
          )
          .replace(
            "import { createDataSourceManager } from './data-source'",
            '',
          )
          .replace(
            "import { constants, locale, messages, utils } from './project'",
            'const { constants, locale, messages, utils } = project',
          ),
      ].join('\n')
      return new Function(
        'React',
        'project',
        `${code}\nreturn { useState, usePage, expression }`,
      )(React, {
        constants: { size: 2 },
        locale: 'zh-CN',
        messages: { 'zh-CN': { hello: '你好 {name}' } },
        utils: {},
      })
    }

    let root: ReturnType<typeof createRoot> | undefined
    afterEach(() => {
      act(() => root?.unmount())
      root = undefined
      vi.unstubAllGlobals()
    })

    async function render(Page: () => unknown) {
      const container = document.createElement('div')
      root = createRoot(container)
      await act(async () => {
        root?.render(createElement(Page as never))
      })
      return container
    }

    it('merges partial updates into the state', async () => {
      const { useState } = runtime()
      let api: [Record<string, unknown>, (u: unknown) => void] | undefined
      await render(() => {
        api = useState({ a: 1, b: 2 })
        return null
      })
      await act(async () => api?.[1]({ b: 3 }))
      expect(api?.[0]).toEqual({ a: 1, b: 3 })
      await act(async () =>
        api?.[1]((prev: { a: number }) => ({ a: prev.a + 1 })),
      )
      expect(api?.[0]).toEqual({ a: 2, b: 3 })
    })

    it('loads the isInit data sources on mount into the state', async () => {
      const fetch = vi.fn(async (url: string) => ({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({ url }),
        text: async () => JSON.stringify({ url }),
      }))
      vi.stubGlobal('fetch', fetch)
      const { useState, usePage, expression } = runtime()
      let state: Record<string, unknown> = {}
      let page: Record<string, any> = {}
      const dataSource = [
        {
          id: 'list',
          isInit: true,
          options: expression(function (this: any) {
            return { uri: `/api/list?id=${this.state.id}` }
          }),
          dataHandler(this: any, response: { data: unknown }) {
            return { ...(response.data as object), size: this.constants.size }
          },
        },
        { id: 'lazy', isInit: false, options: { uri: '/api/lazy' } },
      ]
      await render(() => {
        const [s, setState] = useState({ id: 7 })
        state = s
        page = usePage({ dataSource }, { state: s, setState, props: {} })
        return null
      })
      await act(async () => {})
      expect(fetch).toHaveBeenCalledTimes(1)
      expect(String(fetch.mock.calls[0][0])).toContain('/api/list?id=7')
      expect(state.list).toEqual({ url: expect.any(String), size: 2 })
      expect(page.dataSourceMap.list.data).toEqual(state.list)
      expect(page.dataSourceMap.lazy.status).toBe('init')
      expect(page.utils).toEqual({})
      expect(page.constants).toEqual({ size: 2 })
      expect(page.i18n('hello', { name: 'a' })).toBe('你好 a')
      await act(async () => {
        await page.reloadDataSource('lazy')
      })
      expect(fetch).toHaveBeenCalledTimes(2)
      expect(state).toHaveProperty('lazy')
    })

    it('works without data sources', async () => {
      const { usePage } = runtime()
      let page: Record<string, any> = {}
      await render(() => {
        page = usePage()
        return null
      })
      expect(Object.keys(page.dataSourceMap)).toEqual([])
    })
  })
})
