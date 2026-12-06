import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (icon); see https://antdv.com/components/icon-cn
const meta = {
  componentName: 'AIcon',
  title: {
    type: 'i18n',
    'zh-CN': '图标',
    'en-US': 'Icon',
  },
  description: {
    type: 'i18n',
    'zh-CN': '语义化的矢量图形。',
    'en-US': 'Semantic vector graphics.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '通用',
    'en-US': 'General',
  },
  docUrl: 'https://antdv.com/components/icon-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标名称',
            'en-US': 'Icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图标名称，即 @ant-design/icons-vue 的导出名，例如 SearchOutlined',
            'en-US':
              'Icon name, an export of @ant-design/icons-vue such as SearchOutlined',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: false,
      },
      {
        name: 'rotate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标旋转角度',
            'en-US': 'Rotate by n degrees',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标旋转角度（IE9 无效）',
            'en-US': 'Rotate by n degrees (not working in IE9)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'spin',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有旋转动画',
            'en-US': 'Rotate icon with animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有旋转动画',
            'en-US': 'Rotate icon with animation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'twoToneColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '双色图标的主要颜色',
            'en-US': 'Two-tone color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '双色图标的主要颜色，仅适用双色图标',
            'en-US': 'Two-tone color, only for two-tone icons',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '图标',
        'en-US': 'Icon',
      },
      screenshot: './screenshots/icon.webp',
      schema: {
        componentName: 'AIcon',
        props: {
          type: 'SmileOutlined',
          style: {
            fontSize: '24px',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
