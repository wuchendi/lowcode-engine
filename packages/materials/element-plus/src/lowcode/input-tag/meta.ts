import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (input-tag); see https://element-plus.org/zh-CN/component/input-tag.html
const meta = {
  componentName: 'ElInputTag',
  title: {
    type: 'i18n',
    'zh-CN': '标签输入框',
    'en-US': 'InputTag',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'InputTag 组件允许用户添加内容作为标签',
    'en-US': 'The InputTag component allows users to add content as tags.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/input-tag.html',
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
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可添加标签的最大数量',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可添加标签的最大数量',
            'en-US': 'max number tags that can be enter',
          },
        },
        setter: 'NumberSetter',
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
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发输入标签的按键',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发输入标签的按键',
            'en-US': 'the key to trigger input tag',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'Enter',
                value: 'Enter',
              },
              {
                title: 'Space',
                value: 'Space',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'Enter',
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以拖动标签',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以拖动标签',
            'en-US': 'whether tags can be dragged',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'delimiter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在匹配分隔符时添加标签',
            'en-US': 'delimiter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在匹配分隔符时添加标签',
            'en-US': 'add a tag when a delimiter is matched',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'Input box size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'input box size',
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
              '当鼠标悬停于折叠标签的文本时，是否显示所有选中的标签。要使用此功能，collapse-tags的值必须为true',
            'en-US':
              'whether show all selected tags when mouse hover text of collapse-tags. To use this, collapse-tags must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'saveOnBlur',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'saveOnBlur',
            'en-US': 'saveOnBlur',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当输入失去焦点时是否保存输入值',
            'en-US':
              'whether to save the input value when the input loses focus',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether to disable input-tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether to disable input-tag',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'readonly',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 readonly 属性',
            'en-US': 'same as readonly in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autofocus',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生  autofocus  属性',
            'en-US': 'same as autofocus in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'id',
            'en-US': 'id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input id 属性',
            'en-US': 'same as id in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生  tabindex  属性',
            'en-US': 'same as tabindex in native input',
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
              '需要显示的 Tag 的最大数量要使用此功能，collapse-tags的值必须为true',
            'en-US':
              'the max tags number to be shown. To use this, collapse-tags must be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'maxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxlength',
            'en-US': 'maxlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生  maxlength  属性',
            'en-US': 'same as maxlength in native input',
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
        name: 'minlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'minlength',
            'en-US': 'minlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生  minlength  属性',
            'en-US': 'same as minlength in native input',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder of input',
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
            'zh-CN': '等价于原生  autocomplete  属性',
            'en-US': 'same as autocomplete in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'off',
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
            'zh-CN': '等价于原生  aria-label  属性',
            'en-US': 'native aria-label attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作为tag的内容',
            'en-US': 'Content as tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作为tag的内容',
            'en-US': 'content as tag',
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
            'zh-CN': 'InputTag 头部内容',
            'en-US': 'Content as InputTag prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'InputTag 头部内容',
            'en-US': 'content as InputTag prefix',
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
            'zh-CN': 'InputTag 尾部内容',
            'en-US': 'Content as InputTag suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'InputTag 尾部内容',
            'en-US': 'content as InputTag suffix',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '绑定值变化时触发的事件',
            'en-US': 'triggers when the modelValue change',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the modelValue change\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 值改变时触发',
            'en-US': 'triggers when the input value change',
          },
          template:
            "onInput(...args, extParams) {\n  // triggers when the input value change\n  console.log('onInput', ...args)\n}",
        },
        {
          name: 'onAddTag',
          description: {
            type: 'i18n',
            'zh-CN': 'tag 被添加时触发',
            'en-US': 'triggers when a tag is added',
          },
          template:
            "onAddTag(...args, extParams) {\n  // triggers when a tag is added\n  console.log('onAddTag', ...args)\n}",
        },
        {
          name: 'onRemoveTag',
          description: {
            type: 'i18n',
            'zh-CN': 'tag 被移除时触发',
            'en-US': 'triggers when a tag is removed',
          },
          template:
            "onRemoveTag(...args, extParams) {\n  // triggers when a tag is removed\n  console.log('onRemoveTag', ...args)\n}",
        },
        {
          name: 'onDragTag',
          description: {
            type: 'i18n',
            'zh-CN': 'tag 被拖动时触发',
            'en-US': 'triggers when a tag is dragged',
          },
          template:
            "onDragTag(...args, extParams) {\n  // triggers when a tag is dragged\n  console.log('onDragTag', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 获得焦点时触发',
            'en-US': 'triggers when InputTag focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when InputTag focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 失去焦点时触发',
            'en-US': 'triggers when InputTag blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when InputTag blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击清除图标时触发',
            'en-US': 'triggers when the clear icon is clicked',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the clear icon is clicked\n  console.log('onClear', ...args)\n}",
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
        'zh-CN': '标签输入框',
        'en-US': 'InputTag',
      },
      screenshot: './screenshots/input-tag.webp',
      schema: {
        componentName: 'ElInputTag',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
