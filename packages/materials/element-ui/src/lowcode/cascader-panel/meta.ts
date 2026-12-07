import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (cascader); see https://element.eleme.cn/#/zh-CN/component/cascader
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
