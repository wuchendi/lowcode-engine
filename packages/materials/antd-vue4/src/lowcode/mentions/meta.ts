import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (mentions); see https://antdv.com/components/mentions-cn
const meta = {
  componentName: 'AMentions',
  title: {
    type: 'i18n',
    'zh-CN': '提及',
    'en-US': 'Mentions',
  },
  description: {
    type: 'i18n',
    'zh-CN': '提及组件。',
    'en-US': 'Mention component.',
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
  docUrl: 'https://antdv.com/components/mentions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获得焦点',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获得焦点',
            'en-US': 'Auto get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'Default value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'Default value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义过滤逻辑',
            'en-US': 'Customize filter option logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义过滤逻辑',
            'en-US': 'Customize filter option logic',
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
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getPopupContainer',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定建议框挂载的 HTML 节点',
            'en-US': 'Set the mount HTML node for suggestions',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'notFoundContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'notFoundContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'Set mentions content when not match',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出层展示位置',
            'en-US': 'Popup placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出层展示位置',
            'en-US': 'Set popup placement',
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
        defaultValue: 'bottom',
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发关键字',
            'en-US': 'Trigger prefix keyword',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置触发关键字',
            'en-US': 'Set trigger prefix keyword',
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
            'zh-CN': '选中项前后分隔符',
            'en-US': 'split',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置选中项前后分隔符',
            'en-US': 'Set split string before and after selected mention',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: ' ',
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'Validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'Set validation status',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'validateSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义触发验证逻辑',
            'en-US': 'Customize trigger search logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义触发验证逻辑',
            'en-US': 'Customize trigger search logic',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值',
            'en-US': 'Value of mentions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置值',
            'en-US': 'Set value of mentions',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项配置',
            'en-US': 'Option Configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项配置',
            'en-US': 'Option Configuration',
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
        name: 'option',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通过 option 插槽',
            'en-US': 'Custom option label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通过 option 插槽，自定义节点',
            'en-US': 'custom option label',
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
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点的时回调',
            'en-US': 'remove focus',
          },
          template:
            "onBlur(extParams) {\n  // remove focus\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '值改变时触发',
            'en-US': 'Trigger when value changed',
          },
          template:
            "onChange(extParams) {\n  // Trigger when value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获得焦点时回调',
            'en-US': 'get focus',
          },
          template:
            "onFocus(extParams) {\n  // get focus\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '文本框值变化时回调',
            'en-US': 'Trigger when prefix hit',
          },
          template:
            "onSearch(extParams) {\n  // Trigger when prefix hit\n  console.log('onSearch', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '选择选项时触发',
            'en-US': 'Trigger when user select the option',
          },
          template:
            "onSelect(extParams) {\n  // Trigger when user select the option\n  console.log('onSelect', extParams)\n}",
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
        'zh-CN': '提及',
        'en-US': 'Mentions',
      },
      screenshot: './screenshots/mentions.webp',
      schema: {
        componentName: 'AMentions',
        props: {
          style: {
            width: '200px',
          },
          options: [
            {
              value: 'a',
              label: '选项一',
            },
            {
              value: 'b',
              label: '选项二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
