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
            'zh-CN': 'v-model',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'binding value',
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
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'max',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'max number tags that can be enter',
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
            'zh-CN': 'tagType',
            'en-US': 'Tag type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tag type',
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
            'zh-CN': 'tagEffect',
            'en-US': 'Tag effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tag effect',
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
            'zh-CN': 'effect',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip theme, built-in theme: dark / light',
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
            'zh-CN': 'trigger',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the key to trigger input tag',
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
            'zh-CN': 'draggable',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether tags can be dragged',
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
            'zh-CN': 'delimiter',
            'en-US': 'delimiter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'add a tag when a delimiter is matched',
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
            'zh-CN': 'size',
            'en-US': 'Input box size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input box size',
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
            'zh-CN':
              'whether to collapse tags to a text when multiple selecting',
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
            'zh-CN': 'collapseTagsTooltip',
            'en-US': 'collapseTagsTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether show all selected tags when mouse hover text of collapse-tags. To use this, collapse-tags must be true',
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
            'zh-CN':
              'whether to save the input value when the input loses focus',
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
            'zh-CN': 'clearable',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show clear button',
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
            'zh-CN': 'clearIcon',
            'en-US': 'Custom clear icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom clear icon component',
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
        defaultValue: 'CircleClose',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'Whether to disable input-tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to disable input-tag',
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
            'zh-CN': 'validateEvent',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to trigger form validation',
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
            'zh-CN': 'same as readonly in native input',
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
            'zh-CN': 'same as autofocus in native input',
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
            'zh-CN': 'same as id in native input',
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
            'zh-CN': 'same as tabindex in native input',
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
              'the max tags number to be shown. To use this, collapse-tags must be true',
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
            'zh-CN': 'same as maxlength in native input',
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
            'zh-CN': 'same as minlength in native input',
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
            'zh-CN': 'placeholder',
            'en-US': 'Placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'placeholder of input',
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
            'zh-CN': 'same as autocomplete in native input',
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
            'zh-CN': 'native aria-label attribute',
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
            'zh-CN': 'InputTag 尾部内容',
            'en-US': 'Content as InputTag suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'InputTag 尾部内容',
            'en-US': 'content as InputTag suffix',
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
            'zh-CN': 'triggers when the modelValue change',
            'en-US': 'triggers when the modelValue change',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the modelValue change\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the input value change',
            'en-US': 'triggers when the input value change',
          },
          template:
            "onInput(...args, extParams) {\n  // triggers when the input value change\n  console.log('onInput', ...args)\n}",
        },
        {
          name: 'onAddTag',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when a tag is added',
            'en-US': 'triggers when a tag is added',
          },
          template:
            "onAddTag(...args, extParams) {\n  // triggers when a tag is added\n  console.log('onAddTag', ...args)\n}",
        },
        {
          name: 'onRemoveTag',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when a tag is removed',
            'en-US': 'triggers when a tag is removed',
          },
          template:
            "onRemoveTag(...args, extParams) {\n  // triggers when a tag is removed\n  console.log('onRemoveTag', ...args)\n}",
        },
        {
          name: 'onDragTag',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when a tag is dragged',
            'en-US': 'triggers when a tag is dragged',
          },
          template:
            "onDragTag(...args, extParams) {\n  // triggers when a tag is dragged\n  console.log('onDragTag', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when InputTag focuses',
            'en-US': 'triggers when InputTag focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when InputTag focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when InputTag blurs',
            'en-US': 'triggers when InputTag blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when InputTag blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the clear icon is clicked',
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
