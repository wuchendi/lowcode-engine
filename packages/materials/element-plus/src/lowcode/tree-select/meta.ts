import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tree-select); see https://element-plus.org/zh-CN/component/tree-select.html
const meta = {
  componentName: 'ElTreeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '树形选择',
    'en-US': 'TreeSelect',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '含有下拉菜单的树形选择器，结合了 el-tree 和 el-select 两个组件的功能。',
    'en-US':
      'The tree selector of the dropdown menu, it combines the functions of components el-tree and el-select.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/tree-select.html',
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
          {
            componentName: 'JsonSetter',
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
                title: 'large',
                value: 'large',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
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
        name: 'collapseTagsTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当鼠标悬停于折叠标签的文本时',
            'en-US': 'collapseTagsTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当鼠标悬停于折叠标签的文本时，是否显示所有选中的标签。要使用此属性，collapse-tags属性必须设定为 true',
            'en-US':
              'whether show all selected tags when mouse hover text of collapse-tags. To use this, collapse-tags must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tagTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠标签工具提示的配置对象',
            'en-US': 'tagTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '折叠标签工具提示的配置对象。要使用此项， collapse-tags 和 collapse-tags-tooltip 必须为 true',
            'en-US':
              'configuration object for the collapse-tags tooltip. To use this, collapse-tags and collapse-tags-tooltip must be true',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'zh-CN':
              'multiple 属性设置为 true 时，代表多选场景下用户最多可以选择的项目数，为 0 则不限制',
            'en-US':
              'maximum number of options user can select when multiple is true. No limit when set to 0',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 input 的 id',
            'en-US': 'Native input id input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 input 的 id',
            'en-US': 'native input id input',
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
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 输入框的原生 name 属性',
            'en-US': 'the name attribute of select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题，内置了 dark / light 两种',
            'en-US': 'tooltip theme, built-in theme: dark / light',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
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
            'zh-CN': 'Select 输入框的原生 autocomplete 属性',
            'en-US': 'the autocomplete attribute of select input',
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
            'zh-CN': '占位符，默认为“Select”',
            'en-US': "placeholder, default is 'Select'",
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
            'zh-CN': 'Select 组件是否可筛选',
            'en-US': 'Whether Select is filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 组件是否可筛选',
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
            'zh-CN':
              '是否允许用户创建新条目，当filterable设置为 true 时才会生效',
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
            'zh-CN': 'filterMethod',
            'en-US': 'Custom filter method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义筛选方法的第一个参数是当前输入的值。只有当 filterable 设置为 true 时才会生效。',
            'en-US':
              'custom filter method, the first parameter is the current input value. To use this, filterable must be true',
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
        name: 'remote',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'remote',
            'en-US': 'remote',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '其中的选项是否从服务器远程加载',
            'en-US': 'whether options are loaded from server',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '远程搜索时的防抖延迟',
            'en-US': 'debounce',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '远程搜索时的防抖延迟（以毫秒为单位）',
            'en-US': 'debounce delay during remote search, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'remoteMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当输入值发生变化时触发的函数',
            'en-US': 'remoteMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当输入值发生变化时触发的函数。它的参数就是当前的输入值。当filterable设置为 true 时才会生效',
            'en-US':
              'function that gets called when the input value changes. Its parameter is the current input value. To use this, filterable must be true',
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
        name: 'remoteShowSuffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '远程搜索方法显示后缀图标',
            'en-US': 'remoteShowSuffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '远程搜索方法显示后缀图标',
            'en-US': 'in remote search method show suffix icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '从服务器加载数据时显示的文本',
            'en-US': 'loadingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '从服务器加载数据时显示的文本，默认为“Loading”',
            'en-US':
              "displayed text while loading data from server, default is 'Loading'",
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
            'zh-CN':
              '搜索条件无匹配时显示的文字，也可以使用 empty 插槽设置，默认是 “No matching data&#39;”',
            'en-US':
              "displayed text when no data matches the filtering query, you can also use slot empty, default is 'No matching data'",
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
            'zh-CN': '无选项时显示的文字',
            'en-US': 'noDataText',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '无选项时显示的文字，也可以使用 empty 插槽设置自定义内容，默认是 “No data”',
            'en-US':
              "displayed text when there is no options, you can also use slot empty, default is 'No data'",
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
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 Select 下拉菜单和标签提示设置自定义类名',
            'en-US':
              "custom class name for Select's dropdown and tags' tooltip",
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '为 Select 下拉菜单和标签提示设置自定义样式',
            'en-US': "custom style for Select's dropdown and tags' tooltip",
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
        name: 'reserveKeyword',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'reserveKeyword',
            'en-US': 'reserveKeyword',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当 multiple 和 filterable被设置为 true 时，是否在选中一个选项后保留当前的搜索关键词',
            'en-US':
              'when multiple and filterable is true, whether to reserve current keyword after selecting an option',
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
            'zh-CN': '是否使用 teleport',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否使用 teleport。设置成 true则会被追加到 append-to 的位置',
            'en-US':
              'whether select dropdown is teleported, if true it will be teleported to where append-to sets',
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
            'en-US': 'which element the select dropdown appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当下拉选择器未被激活并且persistent设置为false，选择器会被删除。',
            'en-US':
              'when select dropdown is inactive and persistent is false, select dropdown will be destroyed',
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
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'custom clear icon component',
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
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标组件',
            'en-US': 'Custom suffix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标组件',
            'en-US': 'custom suffix icon component',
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
        name: 'tagType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签类型',
            'en-US': 'Tag type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签类型',
            'en-US': 'tag type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'tagEffect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签效果',
            'en-US': 'Tag effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签效果',
            'en-US': 'tag effect',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'light',
                value: 'light',
              },
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'plain',
                value: 'plain',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉面板偏移量',
            'en-US': 'Offset of the dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉面板偏移量',
            'en-US': 'offset of the dropdown',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 12,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单的内容是否有箭头',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的内容是否有箭头',
            'en-US': 'whether the dropdown has an arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉框出现的位置',
            'en-US': 'Position of dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框出现的位置',
            'en-US': 'position of dropdown',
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
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom-start',
      },
      {
        name: 'fallbackPlacements',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fallbackPlacements',
            'en-US': 'fallbackPlacements',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dropdown 可用的 positions 请查看popper.js 文档',
            'en-US': 'list of possible positions for dropdown popper.js',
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
        name: 'maxCollapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCollapseTags',
            'en-US': 'maxCollapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '需要显示的 Tag 的最大数量只有当 collapse-tags 设置为 true 时才会生效。',
            'en-US':
              'the max tags number to be shown. To use this, collapse-tags must be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popper.js 参数',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js 参数',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input aria-label 属性',
            'en-US': 'same as aria-label in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'emptyValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件的空值配置',
            'en-US': 'Empty values of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件的空值配置， 参考config-provider',
            'en-US': 'empty values of component, see config-provider',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清空选项的值',
            'en-US': 'Clear return value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清空选项的值， 参考config-provider',
            'en-US': 'clear return value, see config-provider',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabindex for input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 的 tabindex',
            'en-US': 'tabindex for input',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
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
            'zh-CN': 'Select 组件头部内容',
            'en-US': 'Content as Select prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 组件头部内容',
            'en-US': 'content as Select prefix',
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
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tag',
            'en-US': 'Content as Select tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '作为 Select 组件的内容时，子标签 data、selectDisabled 和 deleteTag 是在版本 2.10.3 中新增的。',
            'en-US':
              'content as Select tag, subTags data, selectDisabled and deleteTag introduced in ^(2.10.3)',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label',
            'en-US': 'Content as Select label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'select 组件自定义标签内容 index 引入于2.11.2',
            'en-US': 'content as Select label. index introduced in ^(2.11.2)',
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
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示数据',
            'en-US': 'Tree data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示数据',
            'en-US': 'tree data',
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
        name: 'emptyText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容为空的时候展示的文本',
            'en-US': 'emptyText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容为空的时候展示的文本',
            'en-US': 'text displayed when data is void',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'nodeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'nodeKey',
            'en-US': 'nodeKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每个树节点用来作为唯一标识的属性，整棵树应该是唯一的',
            'en-US':
              'unique identity key name for nodes, its value should be unique across the whole tree',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '配置选项，具体看下表',
            'en-US': 'configuration options, see the following table',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'renderAfterExpand',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'renderAfterExpand',
            'en-US': 'renderAfterExpand',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在第一次展开某个树节点后才渲染其子节点',
            'en-US':
              'whether to render child nodes only after a parent node is expanded for the first time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'load',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载子树数据的方法',
            'en-US': 'load',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载子树数据的方法，仅当 lazy 属性为true 时生效',
            'en-US':
              'method for loading subtree data, only works when lazy is true',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'renderContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'renderContent',
            'en-US': 'renderContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '树节点的内容区的渲染 Function',
            'en-US': 'render function for tree node',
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
        name: 'highlightCurrent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点',
            'en-US': 'highlightCurrent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点，默认值是 false。',
            'en-US': 'whether current node is highlighted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultExpandAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认展开所有节点',
            'en-US': 'defaultExpandAll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认展开所有节点',
            'en-US': 'whether to expand all nodes by default',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandOnClickNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandOnClickNode',
            'en-US': 'expandOnClickNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在点击节点的时候展开或者收缩节点， 默认值为 true，如果为 false，则只有点箭头图标的时候才会展开或者收缩节点。',
            'en-US':
              'whether to expand or collapse node when clicking on the node, if false, then expand or collapse node only when clicking on the arrow icon.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'checkOnClickNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击节点的时候选中节点',
            'en-US': 'checkOnClickNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在点击节点的时候选中节点，默认值为 false，即只有在点击复选框时才会选中节点。',
            'en-US':
              'whether to check or uncheck node when clicking on the node, if false, the node can only be checked or unchecked by clicking on the checkbox.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkOnClickLeaf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击叶节点',
            'en-US': 'checkOnClickLeaf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击叶节点(最后一个子节点)时是否选中或取消选中节点。',
            'en-US':
              'whether to check or uncheck node when clicking on leaf node (last children).',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autoExpandParent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoExpandParent',
            'en-US': 'autoExpandParent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开子节点的时候是否自动展开父节点',
            'en-US':
              'whether to expand father node when a child node is expanded',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'defaultExpandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultExpandedKeys',
            'en-US': 'defaultExpandedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开的节点的 key 的数组',
            'en-US': 'array of keys of initially expanded nodes',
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
        name: 'showCheckbox',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点是否可被选择',
            'en-US': 'Whether node is selectable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点是否可被选择',
            'en-US': 'whether node is selectable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkStrictly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在显示复选框的情况下',
            'en-US': 'checkStrictly',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在显示复选框的情况下，是否严格的遵循父子不互相关联的做法，默认为 false',
            'en-US':
              'whether checked state of a node not affects its father and child nodes when show-checkbox is true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultCheckedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultCheckedKeys',
            'en-US': 'defaultCheckedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认勾选的节点的 key 的数组',
            'en-US': 'array of keys of initially checked nodes',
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
        name: 'currentNodeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中的节点',
            'en-US': 'currentNodeKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中的节点',
            'en-US': 'key of initially selected node',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterNodeMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对树节点进行筛选时执行的方法',
            'en-US': 'filterNodeMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对树节点进行筛选时执行的方法，返回 false 则表示这个节点会被隐藏',
            'en-US':
              'this function will be executed on each node when use filter method. if return false, tree node will be hidden.',
          },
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
      },
      {
        name: 'accordion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'accordion',
            'en-US': 'accordion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否每次只打开一个同级树节点展开',
            'en-US':
              'whether only one node among the same level can be expanded at one time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '相邻级节点间的水平缩进',
            'en-US': 'indent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '相邻级节点间的水平缩进，单位为像素',
            'en-US':
              'horizontal indentation of nodes in adjacent levels in pixels',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 18,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点图标组件',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树节点图标组件',
            'en-US': 'custom tree node icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点，需与 load 方法结合使用',
            'en-US': 'whether to lazy load leaf node, used with load attribute',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启拖拽节点功能',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启拖拽节点功能',
            'en-US': 'whether enable tree nodes drag and drop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'allowDrag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowDrag',
            'en-US': 'allowDrag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '判断节点能否被拖拽如果返回 false ，节点不能被拖动',
            'en-US':
              'this function will be executed before dragging a node. If false is returned, the node can not be dragged',
          },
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
      },
      {
        name: 'allowDrop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowDrop',
            'en-US': 'allowDrop',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '拖拽时判定目标节点能否成为拖动目标位置。如果返回 false ，拖动节点不能被拖放到目标节点。 type 参数有三种情况：&#39;prev&#39;、&#39;inner&#39; 和 &#39;next&#39;，分别表示放置在目标节点前、插入至目标节点和放置在目标节点后',
            'en-US':
              "this function will be executed before the dragging node is dropped. If false is returned, the dragging node can not be dropped at the target node. type has three possible values: 'prev' (inserting the dragging node before the target node), 'inner' (inserting the dragging node to the target node) and 'next' (inserting the dragging node after the target node)",
          },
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
      },
      {
        name: 'cacheData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cacheData',
            'en-US': 'cacheData',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'The cached data of the lazy node, the structure is the same as the data, used to get the label of the unloaded data',
            'en-US':
              'The cached data of the lazy node, the structure is the same as the data, used to get the label of the unloaded data',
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
            'zh-CN': '选中值发生变化时触发',
            'en-US': 'triggers when the selected value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the selected value changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '下拉框出现/隐藏时触发',
            'en-US': 'triggers when the dropdown appears/disappears',
          },
          template:
            "onVisibleChange(...args, extParams) {\n  // triggers when the dropdown appears/disappears\n  console.log('onVisibleChange', ...args)\n}",
        },
        {
          name: 'onRemoveTag',
          description: {
            type: 'i18n',
            'zh-CN': '多选模式下移除tag时触发',
            'en-US': 'triggers when a tag is removed in multiple mode',
          },
          template:
            "onRemoveTag(...args, extParams) {\n  // triggers when a tag is removed in multiple mode\n  console.log('onRemoveTag', ...args)\n}",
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
            "onClear(...args, extParams) {\n  // triggers when the clear icon is clicked in a clearable Select\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当 input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当 input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onPopupScroll',
          description: {
            type: 'i18n',
            'zh-CN': '下拉滚动时触发',
            'en-US': 'triggers when dropdown scrolls',
          },
          template:
            "onPopupScroll(...args, extParams) {\n  // triggers when dropdown scrolls\n  console.log('onPopupScroll', ...args)\n}",
        },
        {
          name: 'onEndReached',
          description: {
            type: 'i18n',
            'zh-CN': '下拉滚动到结束时触发器',
            'en-US': 'triggers when dropdown scroll reaches an end',
          },
          template:
            "onEndReached(...args, extParams) {\n  // triggers when dropdown scroll reaches an end\n  console.log('onEndReached', ...args)\n}",
        },
        {
          name: 'onNodeClick',
          description: {
            type: 'i18n',
            'zh-CN': '当节点被点击的时候触发',
            'en-US': 'triggers when a node is clicked',
          },
          template:
            "onNodeClick(extParams) {\n  // triggers when a node is clicked\n  console.log('onNodeClick', extParams)\n}",
        },
        {
          name: 'onNodeContextmenu',
          description: {
            type: 'i18n',
            'zh-CN': '当某一节点被鼠标右键点击时会触发该事件',
            'en-US': 'triggers when a node is clicked by right button',
          },
          template:
            "onNodeContextmenu(extParams) {\n  // triggers when a node is clicked by right button\n  console.log('onNodeContextmenu', extParams)\n}",
        },
        {
          name: 'onCheckChange',
          description: {
            type: 'i18n',
            'zh-CN': '当复选框被点击的时候触发',
            'en-US': 'triggers when the selected state of the node changes',
          },
          template:
            "onCheckChange(extParams) {\n  // triggers when the selected state of the node changes\n  console.log('onCheckChange', extParams)\n}",
        },
        {
          name: 'onCheck',
          description: {
            type: 'i18n',
            'zh-CN': '点击节点复选框之后触发',
            'en-US': 'triggers after clicking the checkbox of a node',
          },
          template:
            "onCheck(extParams) {\n  // triggers after clicking the checkbox of a node\n  console.log('onCheck', extParams)\n}",
        },
        {
          name: 'onCurrentChange',
          description: {
            type: 'i18n',
            'zh-CN': '当前选中节点变化时触发的事件',
            'en-US': 'triggers when current node changes',
          },
          template:
            "onCurrentChange(extParams) {\n  // triggers when current node changes\n  console.log('onCurrentChange', extParams)\n}",
        },
        {
          name: 'onNodeExpand',
          description: {
            type: 'i18n',
            'zh-CN': '节点被展开时触发的事件',
            'en-US': 'triggers when current node open',
          },
          template:
            "onNodeExpand(extParams) {\n  // triggers when current node open\n  console.log('onNodeExpand', extParams)\n}",
        },
        {
          name: 'onNodeCollapse',
          description: {
            type: 'i18n',
            'zh-CN': '节点被关闭时触发的事件',
            'en-US': 'triggers when current node close',
          },
          template:
            "onNodeCollapse(extParams) {\n  // triggers when current node close\n  console.log('onNodeCollapse', extParams)\n}",
        },
        {
          name: 'onNodeDragStart',
          description: {
            type: 'i18n',
            'zh-CN': '节点开始拖拽时触发的事件',
            'en-US': 'triggers when dragging starts',
          },
          template:
            "onNodeDragStart(extParams) {\n  // triggers when dragging starts\n  console.log('onNodeDragStart', extParams)\n}",
        },
        {
          name: 'onNodeDragEnter',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽进入其他节点时触发的事件',
            'en-US': 'triggers when the dragging node enters another node',
          },
          template:
            "onNodeDragEnter(extParams) {\n  // triggers when the dragging node enters another node\n  console.log('onNodeDragEnter', extParams)\n}",
        },
        {
          name: 'onNodeDragLeave',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽离开某个节点时触发的事件',
            'en-US': 'triggers when the dragging node leaves a node',
          },
          template:
            "onNodeDragLeave(extParams) {\n  // triggers when the dragging node leaves a node\n  console.log('onNodeDragLeave', extParams)\n}",
        },
        {
          name: 'onNodeDragOver',
          description: {
            type: 'i18n',
            'zh-CN': '在拖拽节点时触发的事件（类似浏览器的 mouseover 事件）',
            'en-US':
              'triggers when dragging over a node (like mouseover event)',
          },
          template:
            "onNodeDragOver(extParams) {\n  // triggers when dragging over a node (like mouseover event)\n  console.log('onNodeDragOver', extParams)\n}",
        },
        {
          name: 'onNodeDragEnd',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽结束时（可能未成功）触发的事件',
            'en-US': 'triggers when dragging ends',
          },
          template:
            "onNodeDragEnd(extParams) {\n  // triggers when dragging ends\n  console.log('onNodeDragEnd', extParams)\n}",
        },
        {
          name: 'onNodeDrop',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽成功完成时触发的事件',
            'en-US': 'triggers after the dragging node is dropped',
          },
          template:
            "onNodeDrop(extParams) {\n  // triggers after the dragging node is dropped\n  console.log('onNodeDrop', extParams)\n}",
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
        'zh-CN': '树形选择',
        'en-US': 'TreeSelect',
      },
      screenshot: './screenshots/tree-select.webp',
      schema: {
        componentName: 'ElTreeSelect',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
