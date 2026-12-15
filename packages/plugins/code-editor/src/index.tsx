import { CodeOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import React from 'react'
import type { FrameworkName } from './frameworks'
import { getFramework } from './frameworks'

// What a page's code saves into its schema, for apps that write pages in code
export type {
  BlockCode,
  Framework,
  FrameworkName,
  SourceResult,
} from './frameworks'
export { getFramework } from './frameworks'
export { insertBlockCode } from './page-code'

import { setupIntl } from './locale'
import { CodeEditorPane } from './pane'
import type { FunctionRequest } from './pane/requests'
import { createFunctionRequests } from './pane/requests'
import { createBlockMerge, createUnsavedCode } from './pane/sync'
import './index.css'
import './style.css'

export interface CodeEditorOptions {
  /** Framework of the renderer: the page code is a React function component or a Vue component. */
  framework: FrameworkName
}

export default definePlugin({
  name: 'codeEditor',
  setup(ctx, options: CodeEditorOptions) {
    const { project, skeleton, events, material } = ctx
    setupIntl(ctx)
    const framework = getFramework(options.framework)
    // Listens before the pane, which opens later (and may never)
    const blocks = createBlockMerge(framework.insertBlock)
    events.on('codeEditor:insertBlock', ({ documentId, name, code }) =>
      blocks.add(documentId, name, code),
    )
    const requests = createFunctionRequests()
    const unsaved = createUnsavedCode()
    const open = (request: Omit<FunctionRequest, 'doc'>) => {
      skeleton.showPanel('codeEditor')
      requests.send({ ...request, doc: project.currentDocument })
    }
    events.on('codeEditor:addFunction', (fn) => open({ ...fn, add: true }))
    events.on('codeEditor:showFunction', (fn) => open({ ...fn, add: false }))

    const schemaDock = skeleton.add({
      area: 'leftArea',
      name: 'codeEditor',
      type: 'PanelDock',
      props: {
        icon: <CodeOutlined />,
        description: { type: 'i18n', 'zh-CN': '源码面板', 'en-US': 'Source' },
      },
      panelProps: {
        width: '500px',
        title: { type: 'i18n', 'zh-CN': '源码面板', 'en-US': 'Source' },
      },
      content: (
        <CodeEditorPane
          material={material}
          project={project}
          events={events}
          framework={framework}
          blocks={blocks}
          requests={requests}
          unsaved={unsaved}
        />
      ),
    })

    if (schemaDock) {
      schemaDock.disable()
      project.onSimulatorRendererReady(() => {
        schemaDock.enable()
      })
    }

    return {
      /** The code of the pane, while it has unsaved edits. */
      unsavedCode: unsaved.read,
    }
  },
})
