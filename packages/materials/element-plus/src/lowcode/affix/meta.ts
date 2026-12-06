import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (affix); see https://element-plus.org/zh-CN/component/affix.html
const meta = {
  componentName: 'ElAffix',
  title: {
    type: 'i18n',
    'zh-CN': '固钉',
    'en-US': 'Affix',
  },
  description: {
    type: 'i18n',
    'zh-CN': '将页面元素固定在特定可视区域。',
    'en-US': 'Fix the element to a specific visible area.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/affix.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'Offset distance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'offset distance',
            'en-US': 'offset distance',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'position',
            'en-US': 'Position of affix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'position of affix',
            'en-US': 'position of affix',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'target',
            'en-US': 'Target container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'target container (CSS selector)',
            'en-US': 'target container (CSS selector)',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zIndex',
            'en-US': 'Z-index of affix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'z-index of affix',
            'en-US': 'z-index of affix',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether affix element is teleported, if true it will be teleported to where append-to sets',
            'en-US':
              'whether affix element is teleported, if true it will be teleported to where append-to sets',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'which element the affix element appends to',
            'en-US': 'which element the affix element appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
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
            'zh-CN': 'triggers when fixed state changed',
            'en-US': 'triggers when fixed state changed',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when fixed state changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when scrolling',
            'en-US': 'triggers when scrolling',
          },
          template:
            "onScroll(...args, extParams) {\n  // triggers when scrolling\n  console.log('onScroll', ...args)\n}",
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
        'zh-CN': '固钉',
        'en-US': 'Affix',
      },
      screenshot: './screenshots/affix.webp',
      schema: {
        componentName: 'ElAffix',
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '固钉',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
