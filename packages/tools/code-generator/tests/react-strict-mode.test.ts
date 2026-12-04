// @vitest-environment jsdom

import * as React from 'react'
import { act, createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { generateProject } from '../src'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const project = {
  version: '1.0.0',
  componentsMap: [],
  componentsTree: [
    { componentName: 'Page', fileName: 'index', props: {}, children: [] },
  ],
} as never

describe('generated React project in StrictMode', async () => {
  const { files } = await generateProject(project, {
    framework: 'react',
    packages: [],
  })

  it('renders the app inside <StrictMode>', () => {
    const main = files['src/main.jsx']
    expect(main).toContain("import { StrictMode } from 'react'")
    expect(main).toContain(
      "createRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <Index />\n  </StrictMode>,\n)",
    )
  })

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
        .replace("import { createDataSourceManager } from './data-source'", '')
        .replace(
          "import { constants, locale, messages, utils } from './project'",
          'const { constants, locale, messages, utils } = project',
        ),
    ].join('\n')
    return new Function(
      'React',
      'project',
      `${code}\nreturn { useState, usePage }`,
    )(React, { constants: {}, locale: 'zh-CN', messages: {}, utils: {} })
  }

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('keeps usePage safe when StrictMode remounts its effects', async () => {
    const pending: ((n: number) => void)[] = []
    const fetch = vi.fn(
      () =>
        new Promise((resolve) => {
          pending.push((n) =>
            resolve({
              ok: true,
              status: 200,
              headers: new Headers({ 'content-type': 'application/json' }),
              json: async () => ({ n }),
              text: async () => JSON.stringify({ n }),
            }),
          )
        }),
    )
    vi.stubGlobal('fetch', fetch)
    const error = vi.spyOn(console, 'error')
    const { useState, usePage } = runtime()
    const dataSource = [
      { id: 'list', isInit: true, options: { uri: '/api/list' } },
    ]
    // Every value `state.list` takes
    const lists: unknown[] = []
    function Page() {
      const [state, setState] = useState({})
      usePage({ dataSource }, { state, setState, props: {} })
      if (state.list !== undefined && lists.at(-1) !== state.list) {
        lists.push(state.list)
      }
      return createElement('span', null, JSON.stringify(state.list ?? null))
    }
    const mount = async () => {
      const container = document.createElement('div')
      const root = createRoot(container)
      await act(async () => {
        root.render(createElement(StrictMode, null, createElement(Page)))
      })
      return { container, root }
    }
    const settle = async (index: number, n: number) => {
      await act(async () => {
        pending[index](n)
      })
    }

    const first = await mount()
    // StrictMode runs the mount effect twice in development
    expect(fetch).toHaveBeenCalledTimes(2)
    act(() => first.root.unmount())

    const second = await mount()
    expect(fetch).toHaveBeenCalledTimes(4)

    // The unmounted instance ignores its results
    await settle(0, 1)
    await settle(1, 2)
    expect(first.container.innerHTML).toBe('')

    // The latest mount's request wins, the stale one of the same instance
    // is ignored even when it resolves later
    await settle(3, 4)
    expect(second.container.textContent).toBe('{"n":4}')
    await settle(2, 3)
    expect(second.container.textContent).toBe('{"n":4}')

    // One completed load reached the state
    expect(lists).toEqual([{ n: 4 }])
    expect(error).not.toHaveBeenCalled()
    act(() => second.root.unmount())
  })
})
