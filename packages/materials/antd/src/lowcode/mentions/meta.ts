import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (mentions); see https://ant.design/components/mentions-cn
const meta = {
  componentName: 'Mentions',
  title: {
    type: 'i18n',
    'zh-CN': '提及',
    'en-US': 'Mentions',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于在输入中提及某人或某事。',
    'en-US': 'Used to mention someone or something in an input.',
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
  docUrl: 'https://ant.design/components/mentions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'Whether to show a clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自适应内容高度',
            'en-US': 'autoSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自适应内容高度，可设置为 true | false 或对象：{ minRows: 2, maxRows: 6 }',
            'en-US':
              'Textarea height autosize feature, can be set to true | false or an object { minRows: 2, maxRows: 6 }',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载中状态',
            'en-US': 'Indicate loading state',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载中状态',
            'en-US': 'Indicate loading state',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
        name: 'popupRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉菜单渲染',
            'en-US': 'popupRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下拉菜单渲染',
            'en-US': 'Customize the dropdown menu rendering',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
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
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'The size of the input box',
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
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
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
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'validating',
                value: 'validating',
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
            'zh-CN': '自定义搜索文本的校验逻辑',
            'en-US': 'validateSearch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义搜索文本的校验逻辑，返回 false 时不显示建议列表',
            'en-US':
              'Custom validation for search text. Return false to hide suggestions.',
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
        name: 'value',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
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
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '失去焦点时触发',
            'en-US': 'Trigger when mentions lose focus',
          },
          template:
            "onBlur(...args) {\n  // Trigger when mentions lose focus\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '值改变时触发',
            'en-US': 'Trigger when value changed',
          },
          template:
            "onChange(...args) {\n  // Trigger when value changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '按下清除按钮的回调',
            'en-US': 'Callback when click the clear button',
          },
          template:
            "onClear(...args) {\n  // Callback when click the clear button\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获得焦点时触发',
            'en-US': 'Trigger when mentions get focus',
          },
          template:
            "onFocus(...args) {\n  // Trigger when mentions get focus\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onResize',
          description: {
            type: 'i18n',
            'zh-CN': 'resize 回调',
            'en-US':
              'The callback function that is triggered when textarea resize',
          },
          template:
            "onResize(...args) {\n  // The callback function that is triggered when textarea resize\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '搜索时触发',
            'en-US': 'Trigger when prefix hit',
          },
          template:
            "onSearch(...args) {\n  // Trigger when prefix hit\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '选择选项时触发',
            'en-US': 'Trigger when user select the option',
          },
          template:
            "onSelect(...args) {\n  // Trigger when user select the option\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onPopupScroll',
          description: {
            type: 'i18n',
            'zh-CN': '滚动时触发',
            'en-US': 'Trigger when mentions scroll',
          },
          template:
            "onPopupScroll(...args) {\n  // Trigger when mentions scroll\n  console.log('onPopupScroll', ...args)\n}",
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
        'en-US': 'Mentions',
      },
      screenshot: './screenshots/mentions.webp',
      schema: {
        componentName: 'Mentions',
        props: {
          style: {
            width: '200px',
          },
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
