import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (space); see https://antdv.com/components/space-cn
const meta = {
  componentName: 'ACompact',
  title: {
    type: 'i18n',
    'zh-CN': '间距 Compact',
    'en-US': 'Space Compact',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://antdv.com/components/space-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': "Option to fit width to its parent\\'s width",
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
            'zh-CN': '指定排列方向',
            'en-US': 'Direction of layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定排列方向',
            'en-US': 'Set direction of layout',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子组件大小',
            'en-US': 'Child component size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子组件大小',
            'en-US': 'Set child component size',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'middle',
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
        'zh-CN': '间距 Compact',
        'en-US': 'Space Compact',
      },
      screenshot: './screenshots/compact.webp',
      schema: {
        componentName: 'ACompact',
        children: [
          {
            componentName: 'AInput',
            props: {},
          },
          {
            componentName: 'AButton',
            props: {
              type: 'primary',
            },
            children: '提交',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
