import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tree); see https://ant.design/components/tree-cn
const meta = {
  componentName: 'Tree.DirectoryTree',
  title: '树形控件 DirectoryTree',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/tree-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'expandAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '目录展开逻辑',
            'en-US': 'expandAction',
          },
          tip: '目录展开逻辑，可选：false | click | doubleClick',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'click',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '树形控件 DirectoryTree',
      screenshot: './screenshots/tree-directory-tree.webp',
      schema: {
        componentName: 'Tree.DirectoryTree',
        props: {
          treeData: [
            {
              title: '节点一',
              value: '1',
              key: '1',
              children: [
                {
                  title: '子节点',
                  value: '1-1',
                  key: '1-1',
                },
              ],
            },
            {
              title: '节点二',
              value: '2',
              key: '2',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
