import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (transfer); see https://element-plus.org/zh-CN/component/transfer.html
const meta = {
  componentName: 'ElTransfer',
  title: {
    type: 'i18n',
    'zh-CN': '穿梭框',
    'en-US': 'Transfer',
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
  docUrl: 'https://element-plus.org/zh-CN/component/transfer.html',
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
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Transfer 的数据源',
            'en-US': 'Data source',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Transfer 的数据源',
            'en-US': 'data source',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"选项"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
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
        name: 'filterable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可搜索',
            'en-US': 'Whether Transfer is filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可搜索',
            'en-US': 'whether Transfer is filterable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filterPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框占位符',
            'en-US': 'filterPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框占位符',
            'en-US': 'placeholder for the filter input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义搜索方法',
            'en-US': 'Custom filter method',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义搜索方法',
            'en-US': 'custom filter method',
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
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'targetOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧列表元素的排序策略',
            'en-US': 'targetOrder',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '右侧列表元素的排序策略：若为 original，则保持与数据源相同的顺序；若为 push，则新加入的元素排在最后；若为 unshift，则新加入的元素排在最前',
            'en-US':
              'order strategy for elements in the target list. If set to original, the elements will keep the same order as the data source. If set to push, the newly added elements will be pushed to the bottom. If set to unshift, the newly added elements will be inserted on the top',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'original',
                value: 'original',
              },
              {
                title: 'push',
                value: 'push',
              },
              {
                title: 'unshift',
                value: 'unshift',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'original',
      },
      {
        name: 'titles',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义列表标题',
            'en-US': 'Custom list titles',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义列表标题',
            'en-US': 'custom list titles',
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
        name: 'buttonTexts',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义按钮文案',
            'en-US': 'Custom button texts',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义按钮文案',
            'en-US': 'custom button texts',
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
        name: 'renderContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义数据项渲染函数',
            'en-US': 'renderContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义数据项渲染函数',
            'en-US': 'custom render function for data items',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表顶部勾选状态文案',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表顶部勾选状态文案',
            'en-US': 'texts for checking status in list header',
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
            'zh-CN': '数据源的字段别名',
            'en-US': 'props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据源的字段别名',
            'en-US': 'prop aliases for data source',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'leftDefaultChecked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'leftDefaultChecked',
            'en-US': 'leftDefaultChecked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始状态下左侧列表的已勾选项的 key 数组',
            'en-US':
              'key array of initially checked data items of the left list',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'rightDefaultChecked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rightDefaultChecked',
            'en-US': 'rightDefaultChecked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始状态下右侧列表的已勾选项的 key 数组',
            'en-US':
              'key array of initially checked data items of the right list',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'virtualScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为大数据启用虚拟滚动',
            'en-US': 'virtualScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为大数据启用虚拟滚动',
            'en-US': 'whether to enable virtual scrolling',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'itemSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的节点高度',
            'en-US': 'itemSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的节点高度 (px)',
            'en-US': 'item height for virtual scrolling',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 30,
      },
      {
        name: 'left-footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧列表底部的内容',
            'en-US': 'left-footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧列表底部的内容',
            'en-US': 'content of left list footer',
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
        name: 'right-footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧列表底部的内容',
            'en-US': 'right-footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧列表底部的内容',
            'en-US': 'content of right list footer',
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
        name: 'left-empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'left-empty',
            'en-US': 'left-empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧面板为空或没有数据符合筛选条件时的内容',
            'en-US':
              'content when left panel is empty or when no data matches the filter',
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
        name: 'right-empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'right-empty',
            'en-US': 'right-empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧面板为空或没有数据符合筛选条件时的内容',
            'en-US':
              'content when right panel is empty or when no data matches the filter',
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
            'zh-CN': '右侧列表元素变化时触发',
            'en-US': 'triggers when data items change in the right list',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when data items change in the right list\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onLeftCheckChange',
          description: {
            type: 'i18n',
            'zh-CN': '左侧列表元素被用户选中 / 取消选中时触发',
            'en-US':
              'triggers when end user changes the checked state of any data item in the left list',
          },
          template:
            "onLeftCheckChange(...args, extParams) {\n  // triggers when end user changes the checked state of any data item in the left list\n  console.log('onLeftCheckChange', ...args)\n}",
        },
        {
          name: 'onRightCheckChange',
          description: {
            type: 'i18n',
            'zh-CN': '右侧列表元素被用户选中 / 取消选中时触发',
            'en-US':
              'triggers when end user changes the checked state of any data item in the right list',
          },
          template:
            "onRightCheckChange(...args, extParams) {\n  // triggers when end user changes the checked state of any data item in the right list\n  console.log('onRightCheckChange', ...args)\n}",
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
        'zh-CN': '穿梭框',
        'en-US': 'Transfer',
      },
      screenshot: './screenshots/transfer.webp',
      schema: {
        componentName: 'ElTransfer',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
