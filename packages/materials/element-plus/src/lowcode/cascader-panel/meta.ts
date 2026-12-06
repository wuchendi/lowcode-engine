import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (cascader); see https://element-plus.org/zh-CN/component/cascader.html
const meta = {
  componentName: 'ElCascaderPanel',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择器 CascaderPanel',
    'en-US': 'Cascader CascaderPanel',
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
  docUrl: 'https://element-plus.org/zh-CN/component/cascader.html',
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
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项的数据源',
            'en-US': 'Data of the options',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选项的数据源， value 和 label 可以通过 CascaderProps 自定义.',
            'en-US':
              'data of the options, the key of value and label can be customize by CascaderProps.',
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
            'zh-CN': '配置选项, 请参阅下面 CascaderProps 表。',
            'en-US':
              'configuration options, see the following CascaderProps table.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'en-US': 'whether to enable virtual scrolling for large data',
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
            'en-US': 'node height for virtual scrolling (px)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 34,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的菜单高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的菜单高度 (px)',
            'en-US': 'menu height for virtual scrolling (px)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 204,
      },
      {
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '没有数据时面板的内容',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '没有数据时面板的内容。',
            'en-US': 'the content of the panel when there is no data.',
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
            "onChange(...args, extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onExpandChange',
          description: {
            type: 'i18n',
            'zh-CN': '当展开节点发生变化时触发',
            'en-US': 'triggers when expand option changes',
          },
          template:
            "onExpandChange(...args, extParams) {\n  // triggers when expand option changes\n  console.log('onExpandChange', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '面板的关闭事件，提供给 Cascader 以便做更好的判断。',
            'en-US':
              'close panel event, provided to Cascader to put away the panel judgment.',
          },
          template:
            "onClose(...args, extParams) {\n  // close panel event, provided to Cascader to put away the panel judgment.\n  console.log('onClose', ...args)\n}",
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
        'zh-CN': '级联选择器 CascaderPanel',
        'en-US': 'Cascader CascaderPanel',
      },
      screenshot: './screenshots/cascader-panel.webp',
      schema: {
        componentName: 'ElCascaderPanel',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
