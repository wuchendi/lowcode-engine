import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree); see https://1x.antdv.com/components/tree-cn/
const meta = {
  componentName: 'ATreeDirectoryTree',
  title: {
    type: 'i18n',
    'zh-CN': '树形控件 DirectoryTree',
    'en-US': 'Tree DirectoryTree',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://1x.antdv.com/components/tree-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'expandAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '目录展开逻辑',
            'en-US': 'Directory open logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "目录展开逻辑，可选 false 'click' 'dblclick'",
            'en-US': "Directory open logic, optional false 'click' 'dblclick'",
          },
        },
        setter: 'StringSetter',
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
      title: {
        type: 'i18n',
        'zh-CN': '树形控件 DirectoryTree',
        'en-US': 'Tree DirectoryTree',
      },
      screenshot: './screenshots/tree-directory-tree.webp',
      schema: {
        componentName: 'ATreeDirectoryTree',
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
          defaultExpandAll: true,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
