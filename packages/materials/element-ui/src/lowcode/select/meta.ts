import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (select); see https://element.eleme.cn/#/zh-CN/component/select
const meta = {
  componentName: 'ElSelect',
  title: {
    type: 'i18n',
    'zh-CN': '选择器',
    'en-US': 'Select',
  },
  description: {
    type: 'i18n',
    'zh-CN': '当选项过多时，使用下拉菜单展示并选择内容。',
    'en-US':
      'When there are plenty of options, use a drop-down menu to display and select desired ones.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/select',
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
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'whether multiple-select is activated',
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
            'zh-CN': '是否禁用',
            'en-US': 'Whether Select is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Select is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'valueKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'valueKey',
            'en-US': 'valueKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作为 value 唯一标识的键名，绑定值为对象类型时必填',
            'en-US':
              'unique identity key name for value, required when value is an object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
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
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以清空选项',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以清空选项',
            'en-US': 'whether select can be cleared',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'collapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseTags',
            'en-US': 'collapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选时是否将选中值按文字的形式展示',
            'en-US':
              'whether to collapse tags to a text when multiple selecting',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'multipleLimit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'multipleLimit',
            'en-US': 'multipleLimit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选时用户最多可以选择的项目数，为 0 则不限制',
            'en-US':
              'maximum number of options user can select when multiple is true. No limit when set to 0',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'select input 的 name 属性',
            'en-US': 'the name attribute of select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autocomplete',
            'en-US': 'autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'select input 的 autocomplete 属性',
            'en-US': 'the autocomplete attribute of select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'off',
      },
      {
        name: 'autoComplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下个主版本弃用',
            'en-US': 'autoComplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下个主版本弃用',
            'en-US': '@DEPRECATED in next major version',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'off',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '占位符',
            'en-US': 'Placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位符',
            'en-US': 'placeholder',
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
            'zh-CN': '是否可搜索',
            'en-US': 'Whether Select is filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可搜索',
            'en-US': 'whether Select is filterable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'allowCreate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许用户创建新条目',
            'en-US': 'allowCreate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许用户创建新条目，需配合 filterable 使用',
            'en-US':
              'whether creating new items is allowed. To use this, filterable must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'remote',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为远程搜索',
            'en-US': 'remote',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为远程搜索',
            'en-US': 'whether options are loaded from server',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'remoteMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '远程搜索方法',
            'en-US': 'Custom remote search method',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '远程搜索方法',
            'en-US': 'custom remote search method',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否正在从远程获取数据',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否正在从远程获取数据',
            'en-US': 'whether Select is loading data from server',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '远程加载时显示的文字',
            'en-US': 'loadingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '远程加载时显示的文字',
            'en-US': 'displayed text while loading data from server',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'noMatchText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索条件无匹配时显示的文字',
            'en-US': 'noMatchText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索条件无匹配时显示的文字，也可以使用slot="empty"设置',
            'en-US':
              'displayed text when no data matches the filtering query, you can also use slot empty',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'noDataText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项为空时显示的文字',
            'en-US': 'noDataText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项为空时显示的文字，也可以使用slot="empty"设置',
            'en-US':
              'displayed text when there is no options, you can also use slot empty',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Select 下拉框的类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 下拉框的类名',
            'en-US': "custom class name for Select's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'reserveKeyword',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选且可搜索时',
            'en-US': 'reserveKeyword',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选且可搜索时，是否在选中一个选项后保留当前的搜索关键词',
            'en-US':
              'when multiple and filter is true, whether to reserve current keyword after selecting an option',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultFirstOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在输入框按下回车',
            'en-US': 'defaultFirstOption',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在输入框按下回车，选择第一个匹配项。需配合 filterable 或 remote 使用',
            'en-US':
              'select first matching option on enter key. Use with filterable or remote',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'popperAppendToBody',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperAppendToBody',
            'en-US': 'popperAppendToBody',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否将弹出框插入至 body 元素。在弹出框的定位出现问题时，可将该属性设置为 false',
            'en-US':
              'whether to append the popper menu to body. If the positioning of the popper is wrong, you can try to set this prop to false',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'automaticDropdown',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对于不可搜索的 Select',
            'en-US': 'For non-filterable Select',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对于不可搜索的 Select，是否在输入框获得焦点后自动弹出选项菜单',
            'en-US':
              'for non-filterable Select, this prop decides if the option menu pops up when the input is focused',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Select 组件头部内容',
            'en-US': 'Content as Select prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 组件头部内容',
            'en-US': 'content as Select prefix',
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
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '无选项时的列表',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '无选项时的列表',
            'en-US': 'content when there is no options',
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
            'zh-CN': '选中值发生变化时触发',
            'en-US': 'triggers when the selected value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the selected value changes\n  console.log('onChange', extParams)\n}",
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
            'zh-CN': '多选模式下移除tag时触发',
            'en-US': 'triggers when a tag is removed in multiple mode',
          },
          template:
            "onRemoveTag(extParams) {\n  // triggers when a tag is removed in multiple mode\n  console.log('onRemoveTag', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '可清空的单选模式下用户点击清空按钮时触发',
            'en-US':
              'triggers when the clear icon is clicked in a clearable Select',
          },
          template:
            "onClear(extParams) {\n  // triggers when the clear icon is clicked in a clearable Select\n  console.log('onClear', extParams)\n}",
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '选择器',
        'en-US': 'Select',
      },
      screenshot: './screenshots/select.webp',
      schema: {
        componentName: 'ElSelect',
        props: {
          style: {
            width: '200px',
          },
          value: '',
        },
        children: [
          {
            componentName: 'ElOption',
            props: {
              label: '选项一',
              value: 'a',
            },
          },
          {
            componentName: 'ElOption',
            props: {
              label: '选项二',
              value: 'b',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
