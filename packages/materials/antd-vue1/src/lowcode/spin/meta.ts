import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (spin); see https://1x.antdv.com/components/spin-cn/
const meta = {
  componentName: 'ASpin',
  title: {
    type: 'i18n',
    'zh-CN': '加载中',
    'en-US': 'Spin',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于页面和区块的加载中状态。',
    'en-US': 'A spinner for displaying loading state of a page or a section.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://1x.antdv.com/components/spin-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'delay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '延迟显示加载效果的时间',
            'en-US': 'delay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '延迟显示加载效果的时间（防止闪烁）',
            'en-US':
              'specifies a delay in milliseconds for loading state (prevent flush)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'indicator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载指示符',
            'en-US': 'indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载指示符',
            'en-US': 'vue node of the spinning indicator',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件大小',
            'en-US': 'Size of Spin',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件大小，可选值为 small default large',
            'en-US': 'size of Spin, options: small, default and large',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'spinning',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为加载中状态',
            'en-US': 'Whether Spin is spinning',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为加载中状态',
            'en-US': 'whether Spin is spinning',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'tip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当作为包裹元素时',
            'en-US': 'tip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当作为包裹元素时，可以自定义描述文案',
            'en-US': 'customize description content when Spin has children',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wrapperClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包装器的类属性',
            'en-US': 'wrapperClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包装器的类属性',
            'en-US': 'className of wrapper when Spin has children',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        'zh-CN': '加载中',
        'en-US': 'Spin',
      },
      screenshot: './screenshots/spin.webp',
      schema: {
        componentName: 'ASpin',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
