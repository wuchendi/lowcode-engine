import { CodeOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import type { AssetsJson } from '@cdlab996/lowcode-types'
import { ContextMenuType } from '@cdlab996/lowcode-types'

// #region load
export const Materials = definePlugin({
  name: 'materials',
  async setup({ material }) {
    const response = await fetch('/assets.json')
    await material.setAssets((await response.json()) as AssetsJson)
  },
})
// #endregion load

// #region transducer
export const TestId = definePlugin({
  name: 'testId',
  setup({ material }) {
    // 给每个组件加一个字段
    material.registerMetadataTransducer((metadata) => {
      const { configure } = metadata
      const field = {
        name: 'data-testid',
        title: '测试标识',
        setter: 'StringSetter',
      }
      return {
        ...metadata,
        configure: { ...configure, props: [...(configure.props ?? []), field] },
      }
    }, 1)
  },
})
// #endregion transducer

// #region action
export const PrintAction = definePlugin({
  name: 'printAction',
  setup({ material }) {
    material.addBuiltinComponentAction({
      name: 'print',
      content: {
        icon: CodeOutlined,
        title: '打印 schema',
        action: (node) => console.log(node.schema),
      },
      condition: (node) => node.componentName !== 'Page',
    })
  },
})
// #endregion action

// #region menu
export const AlignMenu = definePlugin({
  name: 'alignMenu',
  setup({ material }) {
    material.addContextMenuOption({
      name: 'divider',
      type: ContextMenuType.SEPARATOR,
    })
    material.addContextMenuOption({
      name: 'width',
      title: '宽度',
      condition: (nodes) => Boolean(nodes?.length),
      items: ['50%', '100%'].map((width) => ({
        name: `width-${width}`,
        title: width,
        action: (nodes) => {
          for (const node of nodes ?? [])
            node.setPropValue('style.width', width)
        },
      })),
    })
  },
})
// #endregion menu
