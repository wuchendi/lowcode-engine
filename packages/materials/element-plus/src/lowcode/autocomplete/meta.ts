import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (autocomplete); see https://element-plus.org/zh-CN/component/autocomplete.html
const meta = {
  componentName: 'ElAutocomplete',
  title: {
    type: 'i18n',
    'zh-CN': '自动补全输入框',
    'en-US': 'Autocomplete',
  },
  description: {
    type: 'i18n',
    'zh-CN': '根据输入内容提供对应的输入建议。',
    'en-US': 'Get some recommended tips based on the current input.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/autocomplete.html',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '占位文本',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位文本',
            'en-US': 'the placeholder of Autocomplete',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可清空',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可清空',
            'en-US': 'whether to show clear button',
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
            'zh-CN': '自动补全组件是否被禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动补全组件是否被禁用',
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
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '获取输入建议的防抖延时',
            'en-US': 'Debounce delay when typing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '获取输入建议的防抖延时，单位为毫秒',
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
            'zh-CN': '获取输入建议的方法',
            'en-US': 'fetchSuggestions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '获取输入建议的方法，仅当你的输入建议数据 resolve 时，通过调用 callback(data:[])  来返回它',
            'en-US':
              'a method to fetch input suggestions. When suggestions are ready, invoke callback(data:[]) to return them to Autocomplete',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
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
        name: 'triggerOnFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'triggerOnFocus',
            'en-US': 'triggerOnFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether show suggestions when input focus',
            'en-US': 'whether show suggestions when input focus',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input name 属性',
            'en-US': 'same as name in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'Native aria-label attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 aria-label属性',
            'en-US': 'native aria-label attribute',
          },
        },
        setter: 'StringSetter',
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
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表的类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表的类名',
            'en-US': "custom class name for autocomplete's dropdown",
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
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'autocomplete 下拉列表的类名',
            'en-US': "custom style for autocomplete's dropdown",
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
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperOptions',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js parameters',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showArrow',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the dropdown has an arrow',
            'en-US': 'whether the dropdown has an arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将下拉列表元素插入 append-to 指向的元素下',
            'en-US': 'whether select dropdown is teleported to the body',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框挂载到哪个 DOM 元素',
            'en-US': 'which select dropdown appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '是否默认高亮远程搜索结果的第一项',
            'en-US':
              'whether to highlight first item in remote search suggestions by default',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fitInputWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉框的宽度是否与输入框相同',
            'en-US': 'fitInputWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框的宽度是否与输入框相同',
            'en-US':
              'whether the width of the dropdown is the same as the input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loopNavigation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '键盘导航是否从末尾循环到开头',
            'en-US': 'loopNavigation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '键盘导航是否从末尾循环到开头',
            'en-US': 'whether keyboard navigation loops from end to start',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'content at the top of the dropdown',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'content at the bottom of the dropdown',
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
            'en-US': 'content as Input prefix',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
            'en-US': 'content as Input suffix',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
            'zh-CN': '输入框前置内容，在 prefix 之前',
            'en-US': 'content to prepend before Input',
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
            'zh-CN': '输入框后置内容，在 suffix 之后',
            'en-US': 'content to append after Input',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '修改加载区域内容',
            'en-US': 'Override loading content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '修改加载区域内容',
            'en-US': 'override loading content',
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
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当选择器的输入框失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当选择器的输入框获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 值改变时触发',
            'en-US': 'triggers when the Input value change',
          },
          template:
            "onInput(...args, extParams) {\n  // triggers when the Input value change\n  console.log('onInput', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '在点击由 clearable 属性生成的清空按钮时触发',
            'en-US':
              'triggers when the Input is cleared by clicking the clear button',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the Input is cleared by clicking the clear button\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击选中建议项时触发',
            'en-US': 'triggers when a suggestion is clicked',
          },
          template:
            "onSelect(...args, extParams) {\n  // triggers when a suggestion is clicked\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 值改变时触发',
            'en-US': 'triggers when the icon inside Input value change',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the icon inside Input value change\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '自动补全输入框',
        'en-US': 'Autocomplete',
      },
      screenshot: './screenshots/autocomplete.webp',
      schema: {
        componentName: 'ElAutocomplete',
        props: {
          fetchSuggestions: [
            {
              value: '选项一',
            },
            {
              value: '选项二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
