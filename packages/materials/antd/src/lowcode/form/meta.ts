import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (form); see https://ant.design/components/form-cn
const meta = {
  componentName: 'Form',
  title: {
    type: 'i18n',
    'zh-CN': '表单',
    'en-US': 'Form',
  },
  description: {
    type: 'i18n',
    'zh-CN': '高性能表单控件，自带数据域管理。包含数据录入、校验以及对应样式。',
    'en-US':
      'High-performance form component with data domain management. Includes data entry, validation, and corresponding styles.',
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '配置 Form.Item 的 colon 的默认值。表示是否显示 label 后面的冒号 (只有在属性 layout 为 horizontal 时有效)',
            'en-US':
              'Configure the default value of colon for Form.Item. Indicates whether the colon after the label is displayed (only effective when prop layout is horizontal)',
          },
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
            'en-US': 'Form component disable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置表单组件禁用，仅对 antd 组件有效',
            'en-US':
              'Set form component disable, only available for antd components',
          },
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
            'zh-CN': 'Form 渲染元素',
            'en-US': 'The Form rendering element',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Form 渲染元素，为 false 则不创建 DOM 节点',
            'en-US':
              'Set the Form rendering element. Do not create a DOM node for false',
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '通过状态管理（如 redux）控制表单字段，如非强需求不推荐使用。查看示例',
            'en-US':
              'Control of form fields through state management (such as redux). Not recommended for non-strong demand. View example',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '经 Form.useForm() 创建的 form 控制实例，不提供时会自动创建',
            'en-US':
              'Form control instance created by Form.useForm(). Automatically created when not provided',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '当 Form.Item 有 hasFeedback 属性时可以自定义图标',
            'en-US':
              'Can be passed custom icons while Form.Item element has hasFeedback',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '表单默认值，只有初始化以及重置时生效',
            'en-US': 'Set value by Form initialization or reset',
          },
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
            'en-US': 'Label text alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本对齐方式',
            'en-US': 'Label text alignment',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本换行方式',
            'en-US': 'whether label can be wrap',
          },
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
            'en-US': 'Label layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'label 标签布局，同  组件，设置 span offset 值，如 {span: 3, offset: 12} 或 sm: {span: 3, offset: 12}',
            'en-US':
              'Label layout, like  component. Set span offset value like {span: 3, offset: 12} or sm: {span: 3, offset: 12}',
          },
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
            'en-US': 'Form layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单布局。horizontal 布局默认在视口宽度不超过 575px 时将标签和控件上下排列，可通过 labelCol 和 wrapperCol 的 xs 配置自定义窄屏下的列宽',
            'en-US':
              'Form layout. By default, horizontal stacks labels above controls when the viewport width is 575px or less. Use the xs settings in labelCol and wrapperCol to customize column widths on narrow screens',
          },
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
            'en-US': 'Form name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单名称，会作为表单字段 id 前缀使用',
            'en-US': 'Form name. Will be the prefix of Field id',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '当字段被删除时保留字段值。你可以通过 getFieldsValue(true) 来获取保留字段值',
            'en-US':
              'Keep field value even when field removed. You can get the preserve field value by getFieldsValue(true)',
          },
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
            'en-US': 'Required mark style',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '必选样式，可以切换为必选或者可选展示样式。此为 Form 配置，Form.Item 无法单独配置',
            'en-US':
              'Required mark style. Can use required mark or optional mark. You can not config to single Form.Item since this is a Form level config',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '提交失败自动滚动到第一个错误字段',
            'en-US': 'Auto scroll to first failed field when submit',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字段组件的尺寸',
            'en-US': 'Field component size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置字段组件的尺寸（仅限 antd 组件）',
            'en-US': 'Set field component size (antd components only)',
          },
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
            'en-US': 'Config tooltip props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置提示属性',
            'en-US': 'Config tooltip props',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'validateMessages',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '验证提示模板',
            'en-US': 'Validation prompt template',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '验证提示模板，说明见下',
            'en-US': 'Validation prompt template, description see below',
          },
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
            'en-US': 'Config field validate trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '统一设置字段触发验证的时机',
            'en-US': 'Config field validate trigger',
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
          tip: {
            type: 'i18n',
            'zh-CN': '表单内控件变体',
            'en-US': 'Variant of components inside form',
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
        name: 'wrapperCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要为输入控件设置布局样式时',
            'en-US': 'wrapperCol',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '需要为输入控件设置布局样式时，使用该属性，用法同 labelCol',
            'en-US': 'The layout for input controls, same as labelCol',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '当表单被卸载时清空表单值',
            'en-US': 'Clear form values when the form is unmounted',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '字段更新时触发回调事件',
            'en-US': 'Trigger when field updated',
          },
          template:
            "onFieldsChange(...args) {\n  // Trigger when field updated\n  console.log('onFieldsChange', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '提交表单且数据验证成功后回调事件',
            'en-US':
              'Trigger after submitting the form and verifying data successfully',
          },
          template:
            "onFinish(...args) {\n  // Trigger after submitting the form and verifying data successfully\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onFinishFailed',
          description: {
            type: 'i18n',
            'zh-CN': '提交表单且数据验证失败后回调事件',
            'en-US':
              'Trigger after submitting the form and verifying data failed',
          },
          template:
            "onFinishFailed(...args) {\n  // Trigger after submitting the form and verifying data failed\n  console.log('onFinishFailed', ...args)\n}",
        },
        {
          name: 'onValuesChange',
          description: {
            type: 'i18n',
            'zh-CN': '字段值更新时触发回调事件',
            'en-US': 'Trigger when value updated',
          },
          template:
            "onValuesChange(...args) {\n  // Trigger when value updated\n  console.log('onValuesChange', ...args)\n}",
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
        'zh-CN': '表单',
        'en-US': 'Form',
      },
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
