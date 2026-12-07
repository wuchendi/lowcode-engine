import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (input); see https://element.eleme.cn/#/zh-CN/component/input
const meta = {
  componentName: 'ElAutocomplete',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 Autocomplete',
    'en-US': 'Input Autocomplete',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/input',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'the placeholder of Autocomplete',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether Autocomplete is disabled',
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
            'zh-CN': '输入建议对象中用于显示的键名',
            'en-US': 'valueKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入建议对象中用于显示的键名',
            'en-US': 'key name of the input suggestion object for display',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '必填值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '必填值，输入绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '获取输入建议的去抖延时',
            'en-US': 'Debounce delay when typing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '获取输入建议的去抖延时',
            'en-US': 'debounce delay when typing, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单弹出位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单弹出位置',
            'en-US': 'placement of the popup menu',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom-start',
      },
      {
        name: 'fetchSuggestions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '返回输入建议的方法',
            'en-US': 'fetchSuggestions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '返回输入建议的方法，仅当你的输入建议数据 resolve 时，通过调用 callback(data:[]) 来返回它',
            'en-US':
              'a method to fetch input suggestions. When suggestions are ready, invoke callback(data:[]) to return them to Autocomplete',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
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
            'zh-CN': 'Autocomplete 下拉列表的类名',
            'en-US': "custom class name for autocomplete's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'triggerOnFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'triggerOnFocus',
            'en-US': 'triggerOnFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在输入框 focus 时显示建议列表',
            'en-US': 'whether show suggestions when input focus',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        name: 'selectWhenUnmatched',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'selectWhenUnmatched',
            'en-US': 'selectWhenUnmatched',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在输入没有任何匹配建议的情况下，按下回车是否触发 select 事件',
            'en-US':
              'whether to emit a select event on enter when there is no autocomplete match',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框关联的label文字',
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框关联的label文字',
            'en-US': 'label text',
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
            'zh-CN': '输入框头部图标',
            'en-US': 'Prefix icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框头部图标',
            'en-US': 'prefix icon class',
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
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尾部图标',
            'en-US': 'Suffix icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尾部图标',
            'en-US': 'suffix icon class',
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
      },
      {
        name: 'hideLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏远程加载时的加载图标',
            'en-US': 'hideLoading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏远程加载时的加载图标',
            'en-US': 'whether to hide the loading icon in remote search',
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
              '是否将下拉列表插入至 body 元素。在下拉列表的定位出现问题时，可将该属性设置为 false',
            'en-US':
              'whether to append the dropdown to body. If the positioning of the dropdown is wrong, you can try to set this prop to false',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'highlightFirstItem',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'highlightFirstItem',
            'en-US': 'highlightFirstItem',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认突出显示远程搜索建议中的第一项',
            'en-US':
              'whether to highlight first item in remote search suggestions by default',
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
            'zh-CN': '输入框头部内容',
            'en-US': 'Content as Input prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框头部内容',
            'en-US': "content as Input prefix, only works when type is 'text'",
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
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尾部内容',
            'en-US': 'Content as Input suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尾部内容',
            'en-US': "content as Input suffix, only works when type is 'text'",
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
        name: 'prepend',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框前置内容',
            'en-US': 'prepend',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框前置内容',
            'en-US':
              "content to prepend before Input, only works when type is 'text'",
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
        name: 'append',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框后置内容',
            'en-US': 'append',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框后置内容',
            'en-US':
              "content to append after Input, only works when type is 'text'",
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
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击选中建议项时触发',
            'en-US': 'triggers when a suggestion is clicked',
          },
          template:
            "onSelect(extParams) {\n  // triggers when a suggestion is clicked\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 值改变时触发',
            'en-US': 'triggers when the icon inside Input value change',
          },
          template:
            "onChange(extParams) {\n  // triggers when the icon inside Input value change\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '输入框 Autocomplete',
        'en-US': 'Input Autocomplete',
      },
      screenshot: './screenshots/autocomplete.webp',
      schema: {
        componentName: 'ElAutocomplete',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
