import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (input); see https://element-plus.org/zh-CN/component/input.html
const meta = {
  componentName: 'ElInput',
  title: {
    type: 'i18n',
    'zh-CN': '输入框',
    'en-US': 'Input',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过鼠标或键盘输入字符',
    'en-US': 'Input data using mouse or keyboard.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/input.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入类型',
            'en-US': 'Type of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入类型，更多信息请参见 MDN',
            'en-US': 'type of input, see more in MDN',
          },
        },
        setter: [
          {
            componentName: 'SelectSetter',
            props: {
              options: [
                {
                  title: 'text',
                  value: 'text',
                },
                {
                  title: 'textarea',
                  value: 'textarea',
                },
                {
                  title: 'number',
                  value: 'number',
                },
                {
                  title: 'password',
                  value: 'password',
                },
                {
                  title: 'email',
                  value: 'email',
                },
                {
                  title: 'search',
                  value: 'search',
                },
                {
                  title: 'tel',
                  value: 'tel',
                },
                {
                  title: 'url',
                  value: 'url',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'text',
      },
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
        ],
        supportVariable: true,
      },
      {
        name: 'modelModifiers',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model 修饰符',
            'en-US': 'V-model modifiers',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'v-model 修饰符，参考 Vue 修饰符',
            'en-US': 'v-model modifiers, reference Vue modifiers',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'zh-CN': '同原生 maxlength 属性',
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
            'zh-CN': '原生属性',
            'en-US': 'minlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，最小输入长度',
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
        name: 'showWordLimit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示统计字数',
            'en-US': 'Whether show word count',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否显示统计字数, 只在 type 为 &#39;text&#39; 或 &#39;textarea&#39; 的时候生效',
            'en-US':
              "whether show word count, only works when type is 'text' or 'textarea'",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wordLimitPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字数统计的位置',
            'en-US': 'Word count position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '字数统计的位置，仅当 show-word-limit 为 true 时生效。',
            'en-US': 'word count position, valid when show-word-limit is true',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'inside',
                value: 'inside',
              },
              {
                title: 'outside',
                value: 'outside',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'inside',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Placeholder of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder of Input',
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
            'zh-CN': '是否显示清除按钮',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮，只有当 type 不是 textarea时生效',
            'en-US':
              "whether to show clear button, only works when type is not 'textarea'",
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
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定输入值的格式',
            'en-US': 'formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定输入值的格式。(只有当 type 是&quot;text&quot;时才能工作)',
            'en-US':
              "specifies the format of the value presented input.(only works when type is 'text')",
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'parser',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定从格式化器输入中提取的值',
            'en-US': 'parser',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定从格式化器输入中提取的值。(仅当 type 是&quot;text&quot;时才起作用)',
            'en-US':
              "specifies the value extracted from formatter input.(only works when type is 'text')",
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
        name: 'showPassword',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示切换密码图标',
            'en-US': 'showPassword',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示切换密码图标',
            'en-US': 'whether to show toggleable password input',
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
            'en-US': 'Whether Input is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Input is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '输入框尺寸，只在 type 不为 &#39;textarea&#39; 时有效',
            'en-US': "size of Input, works when type is not 'textarea'",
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
        name: 'prefixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'Prefix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'prefix icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标',
            'en-US': 'Suffix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标',
            'en-US': 'suffix icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框行数',
            'en-US': 'rows',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框行数，仅 type 为 &#39;textarea&#39; 时有效',
            'en-US':
              "number of rows of textarea, only works when type is 'textarea'",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2,
      },
      {
        name: 'autosize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autosize',
            'en-US': 'autosize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'textarea 高度是否自适应，仅 type 为 &#39;textarea&#39; 时生效。可以接受一个对象，比如: { minRows: 2, maxRows: 6 }',
            'en-US':
              "whether textarea has an adaptive height, only works when type is 'textarea'. Can accept an object, e.g. { minRows: 2, maxRows: 6 }",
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
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autocomplete',
            'en-US': 'autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 autocomplete 属性',
            'en-US': 'same as autocomplete in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'off',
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 readonly 属性',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 readonly 属性，是否只读',
            'en-US': 'same as readonly in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 max 属性',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 max 属性，设置最大值',
            'en-US': 'same as max in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，设置最小值',
            'en-US': 'same as min in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，设置输入字段的合法数字间隔',
            'en-US': 'same as step in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'resize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制是否能被用户缩放',
            'en-US': 'Control the resizability',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制是否能被用户缩放',
            'en-US': 'control the resizability',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'none',
                value: 'none',
              },
              {
                title: 'both',
                value: 'both',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，自动获取焦点',
            'en-US': 'same as autofocus in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'form',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'form',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'same as form in native input',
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
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'Input tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'input tabindex',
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
        name: 'inputStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inputStyle',
            'en-US': 'inputStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 元素或 textarea 元素的 style',
            'en-US': 'the style of the input element or textarea element',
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
        name: 'inputmode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inputmode',
            'en-US': 'inputmode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input inputmode 属性',
            'en-US': 'same as inputmode in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'countGraphemes',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义函数用于计算字形',
            'en-US': 'countGraphemes',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义函数用于计算字形；设置后，将绕过原生的 maxlength/minlength 约束。组件使用 Intl.Segmenter（Chrome 87+、Firefox 125+、Safari 14.1+）进行正确的字素聚类；旧版浏览器回退到使用 Array.from() 进行码点迭代。',
            'en-US':
              'custom function to count graphemes; when set, native maxlength/minlength constraints are bypassed. Component uses Intl.Segmenter (Chrome 87+, Firefox 125+, Safari 14.1+) for proper grapheme clustering; older browsers fall back to Array.from() for code-point iteration',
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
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
            'zh-CN': '输入框头部内容，只对非 type=&quot;textarea&quot; 有效',
            'en-US':
              "content as Input prefix, only works when type is not 'textarea'",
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
            'zh-CN': '输入框尾部内容，只对非 type=&quot;textarea&quot; 有效',
            'en-US':
              "content as Input suffix, only works when type is not 'textarea'",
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
            'zh-CN': '输入框前置内容，只对非 type=&quot;textarea&quot; 有效',
            'en-US':
              "content to prepend before Input, only works when type is not 'textarea'",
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
            'zh-CN': '输入框后置内容，只对非 type=&quot;textarea&quot; 有效',
            'en-US':
              "content to append after Input, only works when type is not 'textarea'",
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
        name: 'password-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作为输入密码图标的内容',
            'en-US': 'password-icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '作为输入密码图标的内容，仅在 show-password 为 true 时生效。 作用域变量为 { visible: boolean }',
            'en-US':
              'content as Input password icon, only works when show-password is true. The scope variable is { visible: boolean }',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '仅当 modelValue 改变时，当输入框失去焦点或用户按Enter时触发',
            'en-US':
              'triggers when the input box loses focus or the user presses Enter, only if the modelValue has changed',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the input box loses focus or the user presses Enter, only if the modelValue has changed\n  console.log('onChange', ...args)\n}",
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
          name: 'onKeydown',
          description: {
            type: 'i18n',
            'zh-CN': '按下键时触发',
            'en-US': 'triggers when a key is pressed down',
          },
          template:
            "onKeydown(...args, extParams) {\n  // triggers when a key is pressed down\n  console.log('onKeydown', ...args)\n}",
        },
        {
          name: 'onMouseleave',
          description: {
            type: 'i18n',
            'zh-CN': '当鼠标离开输入元素时触发',
            'en-US': 'triggers when the mouse leaves the Input element',
          },
          template:
            "onMouseleave(...args, extParams) {\n  // triggers when the mouse leaves the Input element\n  console.log('onMouseleave', ...args)\n}",
        },
        {
          name: 'onMouseenter',
          description: {
            type: 'i18n',
            'zh-CN': '当鼠标进入输入元素时触发',
            'en-US': 'triggers when the mouse enters the Input element',
          },
          template:
            "onMouseenter(...args, extParams) {\n  // triggers when the mouse enters the Input element\n  console.log('onMouseenter', ...args)\n}",
        },
        {
          name: 'onCompositionstart',
          description: {
            type: 'i18n',
            'zh-CN': '输入法输入开始时触发',
            'en-US': 'triggers when the composition starts',
          },
          template:
            "onCompositionstart(...args, extParams) {\n  // triggers when the composition starts\n  console.log('onCompositionstart', ...args)\n}",
        },
        {
          name: 'onCompositionupdate',
          description: {
            type: 'i18n',
            'zh-CN': '输入法输入改变时触发',
            'en-US': 'triggers when the composition is updated',
          },
          template:
            "onCompositionupdate(...args, extParams) {\n  // triggers when the composition is updated\n  console.log('onCompositionupdate', ...args)\n}",
        },
        {
          name: 'onCompositionend',
          description: {
            type: 'i18n',
            'zh-CN': '输入法输入完成时触发',
            'en-US': 'triggers when the composition ends',
          },
          template:
            "onCompositionend(...args, extParams) {\n  // triggers when the composition ends\n  console.log('onCompositionend', ...args)\n}",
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
        'zh-CN': '输入框',
        'en-US': 'Input',
      },
      screenshot: './screenshots/input.webp',
      schema: {
        componentName: 'ElInput',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
