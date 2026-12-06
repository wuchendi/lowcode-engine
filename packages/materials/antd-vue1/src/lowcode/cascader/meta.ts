import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (cascader); see https://1x.antdv.com/components/cascader-cn/
const meta = {
  componentName: 'ACascader',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择',
    'en-US': 'Cascader',
  },
  description: {
    type: 'i18n',
    'zh-CN': '级联选择框。',
    'en-US': 'Cascade selection box.',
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
  docUrl: 'https://1x.antdv.com/components/cascader-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持清除',
            'en-US': 'Whether allow clear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持清除',
            'en-US': 'whether allow clear',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autoFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autoFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'changeOnSelect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当此项为 true 时',
            'en-US': 'changeOnSelect',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当此项为 true 时，点选每级菜单选项值都会发生变化，具体见上面的演示',
            'en-US':
              'change value on each selection if set to true, see above demo for details',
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
            'zh-CN': '默认的选中项',
            'en-US': 'Initial selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的选中项',
            'en-US': 'initial selected value',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether disabled select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether disabled select',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'displayRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择后展示的渲染函数',
            'en-US': 'displayRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选择后展示的渲染函数,可使用 slot="displayRender" 和 slot-scope="{labels, selectedOptions}"',
            'en-US':
              'render function of displaying selected options, you can use slot="displayRender" and slot-scope="{labels, selectedOptions}"',
          },
        },
        setter: [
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
        name: 'expandTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '次级菜单的展开方式',
            'en-US': 'expandTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "次级菜单的展开方式，可选 'click' 和 'hover'",
            'en-US':
              "expand current item when click or hover, one of 'click' 'hover'",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'click',
      },
      {
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'fieldNames',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 options 中 label name children 的字段',
            'en-US': 'custom field name for label and value and children',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单渲染父节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。',
            'en-US':
              'Parent Node which the selector should be rendered to. Default to body. When position issues happen, try to modify it into scrollable content and position it relative.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于动态加载选项',
            'en-US': 'To load option lazily',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于动态加载选项，无法与 showSearch 一起使用',
            'en-US':
              'To load option lazily, and it cannot work with showSearch',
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
            'en-US': 'Specify content to show when no result matches.',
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
            'en-US': 'Data options of cascade',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'data options of cascade',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'input placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
            'en-US': 'popupClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
            'en-US': 'additional className of popup overlay',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popupStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义浮层样式',
            'en-US': 'popupStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层样式',
            'en-US': 'additional style of popup overlay',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'popupPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '浮层预设位置',
            'en-US': 'popupPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '浮层预设位置：bottomLeft bottomRight topLeft topRight',
            'en-US':
              'use preset popup align config from builtinPlacements：bottomLeft bottomRight topLeft topRight',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottomLeft',
      },
      {
        name: 'popupVisible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制浮层显隐',
            'en-US': 'Visible of cascader popup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制浮层显隐',
            'en-US': 'set visible of cascader popup',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'showSearch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'Whether show search input in single mode.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'Input size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小，可选 large default small',
            'en-US': 'input size, one of large default small',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'Selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'selected value',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选择完成后的回调',
            'en-US': 'callback when finishing cascader select',
          },
          template:
            "onChange(extParams) {\n  // callback when finishing cascader select\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onPopupVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '显示/隐藏浮层的回调',
            'en-US': 'callback when popup shown or hidden',
          },
          template:
            "onPopupVisibleChange(extParams) {\n  // callback when popup shown or hidden\n  console.log('onPopupVisibleChange', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '输入框变化时的回调',
            'en-US': 'callback when input value change',
          },
          template:
            "onSearch(extParams) {\n  // callback when input value change\n  console.log('onSearch', extParams)\n}",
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
        'zh-CN': '级联选择',
        'en-US': 'Cascader',
      },
      screenshot: './screenshots/cascader.webp',
      schema: {
        componentName: 'ACascader',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
