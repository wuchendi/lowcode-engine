import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (anchor); see https://element-plus.org/zh-CN/component/anchor.html
const meta = {
  componentName: 'ElAnchor',
  title: {
    type: 'i18n',
    'zh-CN': '锚点',
    'en-US': 'Anchor',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过锚点，您可以很快找到当前页面上信息内容的位置。',
    'en-US':
      'Through the anchor point, you can quickly find the position of the information content on the current page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/anchor.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'container',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'container',
            'en-US': 'Scroll container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Scroll container.',
            'en-US': 'Scroll container.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Set the offset of the anchor scroll.',
            'en-US': 'Set the offset of the anchor scroll.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'bound',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'bound',
            'en-US': 'bound',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'The offset of the element starting to trigger the anchor.',
            'en-US':
              'The offset of the element starting to trigger the anchor.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 15,
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'duration',
            'en-US': 'duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Set the scroll duration of the container, in milliseconds.',
            'en-US':
              'Set the scroll duration of the container, in milliseconds.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'marker',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'marker',
            'en-US': 'marker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Whether to show the marker.',
            'en-US': 'Whether to show the marker.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'type',
            'en-US': 'Anchor type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Set Anchor type.',
            'en-US': 'Set Anchor type.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'underline',
                value: 'underline',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'direction',
            'en-US': 'Anchor direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Set Anchor direction.',
            'en-US': 'Set Anchor direction.',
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
        defaultValue: 'vertical',
      },
      {
        name: 'selectScrollTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'selectScrollTop',
            'en-US': 'selectScrollTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Scroll whether link is selected at the top',
            'en-US': 'Scroll whether link is selected at the top',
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
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': 'step 改变时的回调',
            'en-US': 'Callback when the step changes',
          },
          template:
            "onChange(...args, extParams) {\n  // Callback when the step changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '当用户点击链接时触发',
            'en-US': 'Triggered when the user clicks on the link',
          },
          template:
            "onClick(...args, extParams) {\n  // Triggered when the user clicks on the link\n  console.log('onClick', ...args)\n}",
        },
      ],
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
        'zh-CN': '锚点',
        'en-US': 'Anchor',
      },
      screenshot: './screenshots/anchor.webp',
      schema: {
        componentName: 'ElAnchor',
        props: {},
        children: '锚点',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
