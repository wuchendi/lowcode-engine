import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (grid); see https://vant-ui.github.io/vant/#/zh-CN/grid
const meta = {
  componentName: 'VanGrid',
  title: {
    type: 'i18n',
    'zh-CN': '宫格',
    'en-US': 'Grid',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '宫格可以在水平方向上把页面分隔成等宽度的区块，用于展示内容或进行页面导航。',
    'en-US':
      'Used to divide the page into blocks of equal width in the horizontal direction for displaying content or page navigation.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/grid',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'columnNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列数',
            'en-US': 'Column Num',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列数',
            'en-US': 'Column Num',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '4',
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标大小，默认单位为px',
            'en-US': 'Icon size',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '28px',
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格子之间的间距',
            'en-US': 'Gutter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格子之间的间距，默认单位为px',
            'en-US': 'Gutter',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '0',
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示边框',
            'en-US': 'Whether to show border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示边框',
            'en-US': 'Whether to show border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将格子内容居中显示',
            'en-US': 'Whether to center content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将格子内容居中显示',
            'en-US': 'Whether to center content',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'square',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将格子固定为正方形',
            'en-US': 'square',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将格子固定为正方形',
            'en-US': 'Whether to be square shape',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clickable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启格子点击反馈',
            'en-US': 'clickable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启格子点击反馈',
            'en-US': 'Whether to show click feedback when clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格子内容排列的方向',
            'en-US': 'Content arrangement direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格子内容排列的方向，可选值为 horizontal',
            'en-US': 'Content arrangement direction, can be set to horizontal',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'reverse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否调换图标和文本的位置',
            'en-US': 'reverse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否调换图标和文本的位置',
            'en-US': 'Whether to reverse the position of icon and text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        'zh-CN': '宫格',
        'en-US': 'Grid',
      },
      screenshot: './screenshots/grid.webp',
      schema: {
        componentName: 'VanGrid',
        children: [
          {
            componentName: 'VanGridItem',
            props: {
              icon: 'photo-o',
              text: '文字',
            },
          },
          {
            componentName: 'VanGridItem',
            props: {
              icon: 'photo-o',
              text: '文字',
            },
          },
          {
            componentName: 'VanGridItem',
            props: {
              icon: 'photo-o',
              text: '文字',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
