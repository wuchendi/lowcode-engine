import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (cascader); see https://element.eleme.cn/#/zh-CN/component/cascader
const meta = {
  componentName: 'ElCascader',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择器',
    'en-US': 'Cascader',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '当一个数据集合有清晰的层级结构时，可通过级联选择器逐级查看并选择。',
    'en-US':
      'If the options have a clear hierarchical structure, Cascader can be used to view and select them.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/cascader',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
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
            'zh-CN': '可选项数据源',
            'en-US': 'options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源，键名可通过 Props 属性配置',
            'en-US':
              'data of the options，the key of value and label can be customize by Props.',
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
              childrenKey: 'children',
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
            'zh-CN': '配置选项',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置选项，具体见下表',
            'en-US': 'configuration options, see the following table.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'Size of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'size of input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder of input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether Cascader is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Cascader is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持清空选项',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持清空选项',
            'en-US': 'whether selected value can be cleared',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showAllLevels',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showAllLevels',
            'en-US': 'showAllLevels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框中是否显示选中值的完整路径',
            'en-US':
              'whether to display all levels of the selected value in the input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'collapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选模式下是否折叠Tag',
            'en-US': 'collapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选模式下是否折叠Tag',
            'en-US': 'whether to collapse tags in multiple selection mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项分隔符',
            'en-US': 'Option label separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项分隔符',
            'en-US': 'option label separator',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可搜索选项',
            'en-US': 'filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可搜索选项',
            'en-US': 'whether the options can be searched',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义搜索逻辑',
            'en-US': 'Customize search logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义搜索逻辑，第一个参数是节点node，第二个参数是搜索关键词keyword，通过返回布尔值表示是否命中',
            'en-US':
              'customize search logic, the first parameter is node, the second is keyword, and need return a boolean value indicating whether it hits.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索关键词输入的去抖延迟',
            'en-US': 'debounce',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索关键词输入的去抖延迟，毫秒',
            'en-US':
              'debounce delay when typing filter keyword, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'beforeFilter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '筛选之前的钩子',
            'en-US': 'beforeFilter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '筛选之前的钩子，参数为输入的值，若返回 false 或者返回 Promise 且被 reject，则停止筛选',
            'en-US':
              'hook function before filtering with the value to be filtered as its parameter. If false is returned or a Promise is returned and then is rejected, filtering will be aborted',
          },
        },
        setter: 'FunctionSetter',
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
            'en-US': "custom class name for Cascader's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '无匹配选项时的内容',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '无匹配选项时的内容',
            'en-US': 'content when there is no matched options.',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当选中节点变化时触发',
            'en-US': 'triggers when the binding value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onExpand-change',
          description: {
            type: 'i18n',
            'zh-CN': '当展开节点发生变化时触发',
            'en-US': 'triggers when expand option changes',
          },
          template:
            "onExpandChange(extParams) {\n  // triggers when expand option changes\n  console.log('onExpandChange', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当失去焦点时触发',
            'en-US': 'triggers when Cascader blurs',
          },
          template:
            "onBlur(extParams) {\n  // triggers when Cascader blurs\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当获得焦点时触发',
            'en-US': 'triggers when Cascader focuses',
          },
          template:
            "onFocus(extParams) {\n  // triggers when Cascader focuses\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onVisible-change',
          description: {
            type: 'i18n',
            'zh-CN': '下拉框出现/隐藏时触发',
            'en-US': 'triggers when the dropdown appears/disappears',
          },
          template:
            "onVisibleChange(extParams) {\n  // triggers when the dropdown appears/disappears\n  console.log('onVisibleChange', extParams)\n}",
        },
        {
          name: 'onRemove-tag',
          description: {
            type: 'i18n',
            'zh-CN': '在多选模式下，移除Tag时触发',
            'en-US': 'triggers when remove tag in multiple selection mode',
          },
          template:
            "onRemoveTag(extParams) {\n  // triggers when remove tag in multiple selection mode\n  console.log('onRemoveTag', extParams)\n}",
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
        'zh-CN': '级联选择器',
        'en-US': 'Cascader',
      },
      screenshot: './screenshots/cascader.webp',
      schema: {
        componentName: 'ElCascader',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
