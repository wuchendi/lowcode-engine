import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (date-picker); see https://element.eleme.cn/#/zh-CN/component/date-picker
const meta = {
  componentName: 'ElDatePicker',
  title: {
    type: 'i18n',
    'zh-CN': '日期选择器',
    'en-US': 'DatePicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于选择或输入日期',
    'en-US': 'Use Date Picker for date input.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/date-picker',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'binding value',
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '完全只读',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '完全只读',
            'en-US': 'whether DatePicker is read only',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether DatePicker is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether DatePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本框可输入',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本框可输入',
            'en-US': 'whether the input is editable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'whether to show clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'Size of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'size of Input',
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
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'Placeholder in non-range mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'placeholder in non-range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'startPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '范围选择时开始日期的占位内容',
            'en-US': 'startPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择时开始日期的占位内容',
            'en-US': 'placeholder for the start date in range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'endPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '范围选择时结束日期的占位内容',
            'en-US': 'endPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择时结束日期的占位内容',
            'en-US': 'placeholder for the end date in range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示类型',
            'en-US': 'Type of the picker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示类型',
            'en-US': 'type of the picker',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'year',
                value: 'year',
              },
              {
                title: 'month',
                value: 'month',
              },
              {
                title: 'date',
                value: 'date',
              },
              {
                title: 'dates',
                value: 'dates',
              },
              {
                title: 'months',
                value: 'months',
              },
              {
                title: 'datetime',
                value: 'datetime',
              },
              {
                title: 'datetimerange',
                value: 'datetimerange',
              },
              {
                title: 'daterange',
                value: 'daterange',
              },
              {
                title: 'monthrange',
                value: 'monthrange',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'date',
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示在输入框中的格式',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示在输入框中的格式',
            'en-US': 'format of the displayed value in the input box',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'alignment',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'DatePicker 下拉框的类名',
            'en-US': "custom class name for DatePicker's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'pickerOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'pickerOptions',
            'en-US': 'Additional options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前时间日期选择器特有的选项参考下表',
            'en-US': 'additional options, check the table below',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rangeSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择范围时的分隔符',
            'en-US': 'Range separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择范围时的分隔符',
            'en-US': 'range separator',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择器打开时默认显示的时间',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选，选择器打开时默认显示的时间',
            'en-US': 'optional, default date of the calendar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultTime',
            'en-US': 'defaultTime',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择时选中日期所使用的当日内具体时刻',
            'en-US':
              'optional, the time value to use when selecting date range',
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
        name: 'valueFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值的格式',
            'en-US': 'Format of binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选，绑定值的格式。不指定则绑定值为 Date 对象',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'same as name in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'unlinkPanels',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'unlinkPanels',
            'en-US': 'unlinkPanels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在范围选择器里取消两个日期面板之间的联动',
            'en-US': 'unlink two date-panels in range-picker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'prefixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义头部图标的类名',
            'en-US': 'Custom prefix icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义头部图标的类名',
            'en-US': 'Custom prefix icon class',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'el-icon-date',
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清空图标的类名',
            'en-US': 'Custom clear icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清空图标的类名',
            'en-US': 'Custom clear icon class',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'el-icon-circle-close',
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'appendToBody',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendToBody',
            'en-US': 'appendToBody',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'DetePicker 自身是否插入至 body 元素上。',
            'en-US': 'whether to append DatePicker itself to body',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '用户确认选定的值时触发',
            'en-US': 'triggers when user confirms the value',
          },
          template:
            "onChange(extParams) {\n  // triggers when user confirms the value\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当 input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当 input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', extParams)\n}",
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
        'zh-CN': '日期选择器',
        'en-US': 'DatePicker',
      },
      screenshot: './screenshots/date-picker.webp',
      schema: {
        componentName: 'ElDatePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
