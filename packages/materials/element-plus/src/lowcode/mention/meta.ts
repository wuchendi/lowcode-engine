import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (mention); see https://element-plus.org/zh-CN/component/mention.html
const meta = {
  componentName: 'ElMention',
  title: {
    type: 'i18n',
    'zh-CN': '提及',
    'en-US': 'Mention',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于在输入中提及某人或某事。',
    'en-US': 'Used to mention someone or something in an input.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/mention.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'options',
            'en-US': 'Mention options list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'mention options list',
            'en-US': 'mention options list',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'props',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'props',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'configuration options',
            'en-US': 'configuration options',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'prefix',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'prefix character to trigger mentions. The string length must be exactly 1',
            'en-US':
              'prefix character to trigger mentions. The string length must be exactly 1',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'split',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'split',
            'en-US': 'Character to split mentions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'character to split mentions. The string length must be exactly 1',
            'en-US':
              'character to split mentions. The string length must be exactly 1',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: ' ',
      },
      {
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'filterOption',
            'en-US': 'Customize filter option logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'customize filter option logic',
            'en-US': 'customize filter option logic',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placement',
            'en-US': 'Popup placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set popup placement',
            'en-US': 'set popup placement',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'top',
                value: 'top',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showArrow',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the dropdown panel has an arrow',
            'en-US': 'whether the dropdown panel has an arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': 'offset of the dropdown panel',
            'en-US': 'offset of the dropdown panel',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'whole',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'whole',
            'en-US': 'whole',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when backspace is pressed to delete, whether the mention content is deleted as a whole',
            'en-US':
              'when backspace is pressed to delete, whether the mention content is deleted as a whole',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkIsWhole',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'checkIsWhole',
            'en-US': 'checkIsWhole',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when backspace is pressed to delete, check if the mention is a whole',
            'en-US':
              'when backspace is pressed to delete, check if the mention is a whole',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'loading',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether the dropdown panel of mentions is in a loading state',
            'en-US':
              'whether the dropdown panel of mentions is in a loading state',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model',
            'en-US': 'Input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input value',
            'en-US': 'input value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class name for dropdown panel',
            'en-US': 'custom class name for dropdown panel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom style for dropdown panel',
            'en-US': 'custom style for dropdown panel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperOptions',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js parameters',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标签内容',
            'en-US': 'Content as option label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标签内容',
            'en-US': 'content as option label',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'content at the top of the dropdown',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'content at the bottom of the dropdown',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'inputslots',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inputslots',
            'en-US': 'inputslots',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '—',
            'en-US': '—',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': 'trigger when prefix hit',
            'en-US': 'trigger when prefix hit',
          },
          template:
            "onSearch(...args, extParams) {\n  // trigger when prefix hit\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': 'trigger when user select the option',
            'en-US': 'trigger when user select the option',
          },
          template:
            "onSelect(...args, extParams) {\n  // trigger when user select the option\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onWholeRemove',
          description: {
            type: 'i18n',
            'zh-CN':
              'trigger when a whole mention is removed and whole is true or check-is-whole is true',
            'en-US':
              'trigger when a whole mention is removed and whole is true or check-is-whole is true',
          },
          template:
            "onWholeRemove(...args, extParams) {\n  // trigger when a whole mention is removed and whole is true or check-is-whole is true\n  console.log('onWholeRemove', ...args)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '—',
            'en-US': '—',
          },
          template:
            "onInput(extParams) {\n  // —\n  console.log('onInput', extParams)\n}",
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
        'zh-CN': '提及',
        'en-US': 'Mention',
      },
      screenshot: './screenshots/mention.webp',
      schema: {
        componentName: 'ElMention',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
