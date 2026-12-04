import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (form); see https://ant.design/components/form-cn
const meta = {
  componentName: 'Form.Item',
  title: '表单 Item',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/form-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'colon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配合 label 属性使用',
            'en-US': 'colon',
          },
          tip: '配合 label 属性使用，表示是否显示 label 后面的冒号',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'dependencies',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '依赖字段',
            'en-US': 'dependencies',
          },
          tip: '设置依赖字段，说明见下',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外的提示信息',
            'en-US': 'extra',
          },
          tip: '额外的提示信息，和 help 类似，当需要错误信息和提示文案同时出现时，可以使用这个。',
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
        name: 'getValueFromEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getValueFromEvent',
            'en-US': 'getValueFromEvent',
          },
          tip: '设置如何将 event 的值转换成字段值',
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
        name: 'getValueProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为子元素添加额外的属性',
            'en-US': 'getValueProps',
          },
          tip: '为子元素添加额外的属性 (不建议通过 getValueProps 生成动态函数 prop，请直接将其传递给子组件)',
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
        name: 'hasFeedback',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hasFeedback',
            'en-US': 'hasFeedback',
          },
          tip: '配合 validateStatus 属性使用，展示校验状态图标，建议只配合 Input 组件使用 此外，它还可以通过 Icons 属性获取反馈图标。',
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
        name: 'help',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示信息',
            'en-US': 'help',
          },
          tip: '提示信息，如不设置，则会根据校验规则自动生成',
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
        name: 'hidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏字段',
            'en-US': 'hidden',
          },
          tip: '是否隐藏字段（依然会收集和校验字段）',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'htmlFor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'htmlFor',
            'en-US': 'htmlFor',
          },
          tip: '设置子元素 label htmlFor 属性',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'initialValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子元素默认值',
            'en-US': 'initialValue',
          },
          tip: '设置子元素默认值，如果与 Form 的 initialValues 冲突则以 Form 为准',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本',
            'en-US': 'label',
          },
          tip: 'label 标签的文本，当不需要 label 又需要与冒号对齐，可以设为 null',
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
        name: 'labelAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签文本对齐方式',
            'en-US': 'labelAlign',
          },
          tip: '标签文本对齐方式',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'end',
      },
      {
        name: 'labelCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label 标签布局',
            'en-US': 'labelCol',
          },
          tip: 'label 标签布局，同  组件，设置 span offset 值，如 {span: 3, offset: 12} 或 sm: {span: 3, offset: 12}。你可以通过 Form 的 labelCol 进行统一设置，不会作用于嵌套 Item。当和 Form 同时设置时，以 Item 为准',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'messageVariables',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认验证字段的信息',
            'en-US': 'messageVariables',
          },
          tip: '默认验证字段的信息，查看详情',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字段名',
            'en-US': 'name',
          },
          tip: '字段名，支持数组',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'normalize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件获取值后进行转换',
            'en-US': 'normalize',
          },
          tip: '组件获取值后进行转换，再放入 Form 中。不支持异步',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'noStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为 true 时不带样式',
            'en-US': 'noStyle',
          },
          tip: '为 true 时不带样式，作为纯字段控件使用。当自身没有 validateStatus 而父元素存在有 validateStatus 的 Form.Item 会继承父元素的 validateStatus，但自身的错误、警告和校验中状态优先',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'preserve',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当字段被删除时保留字段值',
            'en-US': 'preserve',
          },
          tip: '当字段被删除时保留字段值',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '必填样式设置',
            'en-US': 'required',
          },
          tip: '必填样式设置。如不设置，则会根据校验规则自动生成。设置为 false 可禁用该样式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'rules',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验规则',
            'en-US': 'rules',
          },
          tip: '校验规则，设置字段的校验逻辑。点击此处查看示例',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'shouldUpdate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义字段更新逻辑',
            'en-US': 'shouldUpdate',
          },
          tip: '自定义字段更新逻辑，说明见下',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置提示信息',
            'en-US': 'tooltip',
          },
          tip: '配置提示信息',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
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
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收集字段值变更的时机',
            'en-US': 'trigger',
          },
          tip: '设置收集字段值变更的时机。点击此处查看示例',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'onChange',
      },
      {
        name: 'validateFirst',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当某一规则校验不通过时',
            'en-US': 'validateFirst',
          },
          tip: '当某一规则校验不通过时，是否停止剩下的规则的校验。设置 parallel 时会并行校验',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'validateDebounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '防抖',
            'en-US': 'validateDebounce',
          },
          tip: '设置防抖，延迟毫秒数后进行校验',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'validateStatus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'validateStatus',
          },
          tip: "校验状态，如不设置，则会根据校验规则自动生成，可选：'success' 'warning' 'error' 'validating'",
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'validateTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字段校验的时机',
            'en-US': 'validateTrigger',
          },
          tip: '设置字段校验的时机',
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
        defaultValue: 'onChange',
      },
      {
        name: 'valuePropName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子节点的值的属性',
            'en-US': 'valuePropName',
          },
          tip: '子节点的值的属性。注意：Switch、Checkbox 的 valuePropName 应该是 checked，否则无法获取这个两个组件的值。该属性为 getValueProps 的封装，自定义 getValueProps 后会失效',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
      },
      {
        name: 'wrapperCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要为输入控件设置布局样式时',
            'en-US': 'wrapperCol',
          },
          tip: '需要为输入控件设置布局样式时，使用该属性，用法同 labelCol。你可以通过 Form 的 wrapperCol 进行统一设置，不会作用于嵌套 Item。当和 Form 同时设置时，以 Item 为准',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单项布局',
            'en-US': 'layout',
          },
          tip: '表单项布局',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['Form'],
      },
    },
  },
  snippets: [
    {
      title: '表单 Item',
      screenshot: './screenshots/form-item.webp',
      schema: {
        componentName: 'Form.Item',
        props: {
          label: '名称',
        },
        children: [
          {
            componentName: 'Input',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
