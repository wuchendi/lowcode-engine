import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://antdv.com/components/input-cn
const meta = {
  componentName: 'AInputGroup',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 InputGroup',
    'en-US': 'Input InputGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://antdv.com/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'compact',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否用紧凑模式',
            'en-US': 'Whether use compact style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否用紧凑模式',
            'en-US': 'Whether use compact style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'size',
            'en-US': 'The size of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Input.Group 中所有的 Input 的大小，可选 large default small',
            'en-US':
              'The size of Input.Group specifies the size of the included Input fields. Available: large default small',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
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
        'zh-CN': '输入框 InputGroup',
        'en-US': 'Input InputGroup',
      },
      screenshot: './screenshots/input-group.webp',
      schema: {
        componentName: 'AInputGroup',
        props: {
          compact: true,
        },
        children: [
          {
            componentName: 'AInput',
            props: {
              style: {
                width: '50%',
              },
            },
          },
          {
            componentName: 'AInput',
            props: {
              style: {
                width: '50%',
              },
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
