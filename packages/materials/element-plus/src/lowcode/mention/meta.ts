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
            'zh-CN': '提及选项列表',
            'en-US': 'Mention options list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提及选项列表',
            'en-US': 'mention options list',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"label":"选项","value":Math.random().toString(36).slice(2, 8)})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'props',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'options 的配置',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'options 的配置',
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
            'zh-CN': '触发字段的前缀',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发字段的前缀。字符串长度必须且只能为 1',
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
            'zh-CN': '用于拆分提及的字符',
            'en-US': 'Character to split mentions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于拆分提及的字符。字符串长度必须且只能为 1',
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
            'zh-CN': '定制筛选器选项逻辑',
            'en-US': 'Customize filter option logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '定制筛选器选项逻辑',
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
            'zh-CN': '弹出位置',
            'en-US': 'Popup placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置弹出位置',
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
            'zh-CN': '下拉菜单的内容是否有箭头',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的内容是否有箭头',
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
            'zh-CN': '下拉面板偏移量',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉面板偏移量',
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
            'zh-CN': '当退格键被按下做删除操作时',
            'en-US': 'whole',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当退格键被按下做删除操作时，是否将提及部分作为整体删除',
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
            'zh-CN': '当退格键被按下做删除操作时',
            'en-US': 'checkIsWhole',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当退格键被按下做删除操作时，检查是否将提及部分作为整体删除',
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
            'zh-CN': '提及的下拉面板是否处于加载状态',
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
            'zh-CN': '输入值',
            'en-US': 'Input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入值',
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
            'zh-CN': '自定义浮层类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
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
            'zh-CN': '自定义浮层类名',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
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
            'zh-CN': 'popper.js 参数',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js 参数',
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
            'zh-CN': '按下触发字段时触发',
            'en-US': 'trigger when prefix hit',
          },
          template:
            "onSearch(...args, extParams) {\n  // trigger when prefix hit\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '当用户选择选项时触发',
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
              '当整个 mention 被移除，且 whole 为 true 或 check-is-whole 为 true 时触发。',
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
