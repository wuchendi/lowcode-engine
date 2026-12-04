import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (form); see https://ant.design/components/form-cn
const meta = {
  componentName: 'Form',
  title: '表单',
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
            'zh-CN': 'colon',
            'en-US': 'colon',
          },
          tip: '配置 Form.Item 的 colon 的默认值。表示是否显示 label 后面的冒号 (只有在属性 layout 为 horizontal 时有效)',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单组件禁用',
            'en-US': 'disabled',
          },
          tip: '设置表单组件禁用，仅对 antd 组件有效',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'component',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': ' Form 渲染元素',
            'en-US': 'component',
          },
          tip: '设置 Form 渲染元素，为 false 则不创建 DOM 节点',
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
        defaultValue: 'form',
      },
      {
        name: 'fields',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通过状态管理',
            'en-US': 'fields',
          },
          tip: '通过状态管理（如 redux）控制表单字段，如非强需求不推荐使用。查看示例',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'form',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '经 Form.useForm',
            'en-US': 'form',
          },
          tip: '经 Form.useForm() 创建的 form 控制实例，不提供时会自动创建',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'feedbackIcons',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'feedbackIcons',
            'en-US': 'feedbackIcons',
          },
          tip: '当 Form.Item 有 hasFeedback 属性时可以自定义图标',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'initialValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单默认值',
            'en-US': 'initialValues',
          },
          tip: '表单默认值，只有初始化以及重置时生效',
        },
        setter: 'JsonSetter',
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
        name: 'labelWrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelWrap',
            'en-US': 'labelWrap',
          },
          tip: 'label 标签的文本换行方式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label 标签布局',
            'en-US': 'labelCol',
          },
          tip: 'label 标签布局，同  组件，设置 span offset 值，如 {span: 3, offset: 12} 或 sm: {span: 3, offset: 12}',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单布局',
            'en-US': 'layout',
          },
          tip: '表单布局。horizontal 布局默认在视口宽度不超过 575px 时将标签和控件上下排列，可通过 labelCol 和 wrapperCol 的 xs 配置自定义窄屏下的列宽',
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
              {
                title: 'inline',
                value: 'inline',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单名称',
            'en-US': 'name',
          },
          tip: '表单名称，会作为表单字段 id 前缀使用',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'preserve',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当字段被删除时保留字段值',
            'en-US': 'preserve',
          },
          tip: '当字段被删除时保留字段值。你可以通过 getFieldsValue(true) 来获取保留字段值',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'requiredMark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '必选样式',
            'en-US': 'requiredMark',
          },
          tip: '必选样式，可以切换为必选或者可选展示样式。此为 Form 配置，Form.Item 无法单独配置',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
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
        defaultValue: true,
      },
      {
        name: 'scrollToFirstError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scrollToFirstError',
            'en-US': 'scrollToFirstError',
          },
          tip: '提交失败自动滚动到第一个错误字段',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字段组件的尺寸',
            'en-US': 'size',
          },
          tip: '设置字段组件的尺寸（仅限 antd 组件）',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'tooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置提示属性',
            'en-US': 'tooltip',
          },
          tip: '配置提示属性',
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
        name: 'validateMessages',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '验证提示模板',
            'en-US': 'validateMessages',
          },
          tip: '验证提示模板，说明见下',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'validateTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '统一设置字段触发验证的时机',
            'en-US': 'validateTrigger',
          },
          tip: '统一设置字段触发验证的时机',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单内控件变体',
            'en-US': 'variant',
          },
          tip: '表单内控件变体',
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
        name: 'wrapperCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要为输入控件设置布局样式时',
            'en-US': 'wrapperCol',
          },
          tip: '需要为输入控件设置布局样式时，使用该属性，用法同 labelCol',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'clearOnDestroy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当表单被卸载时清空表单值',
            'en-US': 'clearOnDestroy',
          },
          tip: '当表单被卸载时清空表单值',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onFieldsChange',
          description: '字段更新时触发回调事件',
          template:
            "onFieldsChange(...args) {\n  // 字段更新时触发回调事件\n  console.log('onFieldsChange', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: '提交表单且数据验证成功后回调事件',
          template:
            "onFinish(...args) {\n  // 提交表单且数据验证成功后回调事件\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onFinishFailed',
          description: '提交表单且数据验证失败后回调事件',
          template:
            "onFinishFailed(...args) {\n  // 提交表单且数据验证失败后回调事件\n  console.log('onFinishFailed', ...args)\n}",
        },
        {
          name: 'onValuesChange',
          description: '字段值更新时触发回调事件',
          template:
            "onValuesChange(...args) {\n  // 字段值更新时触发回调事件\n  console.log('onValuesChange', ...args)\n}",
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
      title: '表单',
      screenshot: './screenshots/form.webp',
      schema: {
        componentName: 'Form',
        props: {
          layout: 'vertical',
        },
        children: [
          {
            componentName: 'Form.Item',
            props: {
              label: '名称',
              name: 'name',
            },
            children: [
              {
                componentName: 'Input',
                props: {},
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
