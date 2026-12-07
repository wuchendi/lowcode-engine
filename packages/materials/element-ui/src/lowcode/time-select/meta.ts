import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (time-picker); see https://element.eleme.cn/#/zh-CN/component/time-picker
const meta = {
  componentName: 'ElTimeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择',
    'en-US': 'TimeSelect',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/time-picker',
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
        setter: 'StringSetter',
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
            'en-US': 'whether TimeSelect is read only',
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
            'en-US': 'Whether TimeSelect is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether TimeSelect is disabled',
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
            'zh-CN': '占位内容',
            'en-US': 'Placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位内容',
            'en-US': 'Placeholder',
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
            'zh-CN': 'TimeSelect 下拉框的类名',
            'en-US': "custom class name for TimeSelect's dropdown",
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
            'zh-CN': '可选时间',
            'en-US': 'Time options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选时间',
            'en-US': 'Time options',
          },
        },
        setter: {
          componentName: 'ObjectSetter',
          props: {
            config: {
              items: [
                {
                  name: 'start',
                  title: {
                    label: {
                      type: 'i18n',
                      'zh-CN': '开始时间',
                      'en-US': 'Start time',
                    },
                    tip: {
                      type: 'i18n',
                      'zh-CN': '开始时间',
                      'en-US': 'start time',
                    },
                  },
                  setter: [
                    {
                      componentName: 'TimePicker',
                      props: {
                        format: 'HH:mm',
                      },
                    },
                    {
                      componentName: 'StringSetter',
                    },
                  ],
                },
                {
                  name: 'end',
                  title: {
                    label: {
                      type: 'i18n',
                      'zh-CN': '结束时间',
                      'en-US': 'End time',
                    },
                    tip: {
                      type: 'i18n',
                      'zh-CN': '结束时间',
                      'en-US': 'end time',
                    },
                  },
                  setter: [
                    {
                      componentName: 'TimePicker',
                      props: {
                        format: 'HH:mm',
                      },
                    },
                    {
                      componentName: 'StringSetter',
                    },
                  ],
                },
                {
                  name: 'step',
                  title: {
                    label: {
                      type: 'i18n',
                      'zh-CN': '间隔时间',
                      'en-US': 'Time step',
                    },
                    tip: {
                      type: 'i18n',
                      'zh-CN': '间隔时间',
                      'en-US': 'time step',
                    },
                  },
                  setter: 'StringSetter',
                },
                {
                  name: 'minTime',
                  title: {
                    label: {
                      type: 'i18n',
                      'zh-CN': '最小时间',
                      'en-US': 'Minimum time',
                    },
                    tip: {
                      type: 'i18n',
                      'zh-CN': '最小时间，小于该时间的时间段将被禁用',
                      'en-US':
                        'minimum time, any time before this time will be disabled',
                    },
                  },
                  setter: [
                    {
                      componentName: 'TimePicker',
                      props: {
                        format: 'HH:mm',
                      },
                    },
                    {
                      componentName: 'StringSetter',
                    },
                  ],
                },
                {
                  name: 'maxTime',
                  title: {
                    label: {
                      type: 'i18n',
                      'zh-CN': '最大时间',
                      'en-US': 'Maximum time',
                    },
                    tip: {
                      type: 'i18n',
                      'zh-CN': '最大时间，大于该时间的时间段将被禁用',
                      'en-US':
                        'maximum time, any time after this time will be disabled',
                    },
                  },
                  setter: [
                    {
                      componentName: 'TimePicker',
                      props: {
                        format: 'HH:mm',
                      },
                    },
                    {
                      componentName: 'StringSetter',
                    },
                  ],
                },
              ],
            },
          },
        },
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
        defaultValue: 'el-icon-time',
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
        'zh-CN': '时间选择',
        'en-US': 'TimeSelect',
      },
      screenshot: './screenshots/time-select.webp',
      schema: {
        componentName: 'ElTimeSelect',
        props: {
          placeholder: '选择时间',
          pickerOptions: {
            start: '09:00',
            step: '00:30',
            end: '18:00',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
