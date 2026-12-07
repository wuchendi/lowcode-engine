import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (radio); see https://vant-ui.github.io/vant/#/zh-CN/radio
const meta = {
  componentName: 'VanRadio',
  title: {
    type: 'i18n',
    'zh-CN': '单选框',
    'en-US': 'Radio',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在一组备选项中进行单选。',
    'en-US': 'Single selection among multiple options.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/radio',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识符',
            'en-US': 'Radio name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标识符，通常为一个唯一的字符串或数字',
            'en-US': 'Radio name, usually a unique string or number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形状',
            'en-US': 'shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形状，可选值为 square dot',
            'en-US': 'Can be set to square dot',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'square',
                value: 'square',
              },
              {
                title: 'dot',
                value: 'dot',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为禁用状态',
            'en-US': 'Whether to disable radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为禁用状态',
            'en-US': 'Whether to disable radio',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用文本内容点击',
            'en-US': 'labelDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用文本内容点击',
            'en-US': 'Whether to disable label click',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本位置',
            'en-US': 'labelPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本位置，可选值为 left',
            'en-US': 'Can be set to left',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标大小，默认单位为 px',
            'en-US': 'Icon size',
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
        defaultValue: '20px',
      },
      {
        name: 'checkedColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中状态颜色',
            'en-US': 'Checked color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中状态颜色',
            'en-US': 'Checked color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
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
            'zh-CN': '点击单选框时触发',
            'en-US': 'Emitted when radio is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when radio is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '单选框',
        'en-US': 'Radio',
      },
      screenshot: './screenshots/radio.webp',
      schema: {
        componentName: 'VanRadio',
        props: {},
        children: '单选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
