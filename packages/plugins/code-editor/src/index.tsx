import { CodeOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import React from 'react'
import type { BlockCode, FrameworkName } from './frameworks'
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
export { unsavedCode } from './pane/sync'

import { setupIntl } from './locale'
import { CodeEditorPane } from './pane'
import { createBlockMerge } from './pane/sync'
import './index.css'
import './style.css'

export interface CodeEditorOptions {
  /** Framework of the renderer: the page code is a React function component or a Vue component. */
  framework: FrameworkName
}

const plugin = (ctx: IPublicModelPluginContext, options: CodeEditorOptions) => {
  const { project, skeleton, event, material } = ctx
  return {
    // Data and methods exposed by the plugin
    exports: () => ({}),
    // Plugin init function, called right after the engine initializes
    async init() {
      setupIntl(ctx)
      const framework = getFramework(options.framework)
      // Listens before the pane, which opens later (and may never)
      const blocks = createBlockMerge(framework.insertBlock)
      event.on(
        'common:codeEditor.insertBlock',
        (data: { documentId: string; name: string; code: BlockCode }) =>
          blocks.add(data.documentId, data.name, data.code),
      )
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
            skeleton={skeleton}
            event={event}
            framework={framework}
            blocks={blocks}
          />
        ),
      })

      if (schemaDock) {
        schemaDock.disable()
        project.onSimulatorRendererReady(() => {
          schemaDock.enable()
        })
      }
    },
  }
}

plugin.pluginName = 'codeEditor'
plugin.meta = {
  preferenceDeclaration: {
    title: 'Code editor options',
    properties: [
      {
        key: 'framework',
        type: 'string',
        description: 'Framework of the renderer: react, vue2 or vue3',
      },
    ],
  },
}

export default plugin
