import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (cell); see https://vant-ui.github.io/vant/#/zh-CN/cell
const meta = {
  componentName: 'VanCellGroup',
  title: {
    type: 'i18n',
    'zh-CN': '单元格 CellGroup',
    'en-US': 'Cell CellGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/cell',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组标题',
            'en-US': 'Group title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组标题',
            'en-US': 'Group title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示为圆角卡片风格',
            'en-US': 'inset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示为圆角卡片风格',
            'en-US': 'Whether to be inset grouped',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'Whether to show outer border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单元格 CellGroup',
        'en-US': 'Cell CellGroup',
      },
      screenshot: './screenshots/cell-group.webp',
      schema: {
        componentName: 'VanCellGroup',
        children: [
          {
            componentName: 'VanCell',
            props: {
              title: '单元格',
              value: '内容',
            },
          },
          {
            componentName: 'VanCell',
            props: {
              title: '单元格',
              value: '内容',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
