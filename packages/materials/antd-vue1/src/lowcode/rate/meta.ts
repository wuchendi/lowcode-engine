import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (rate); see https://1x.antdv.com/components/rate-cn/
const meta = {
  componentName: 'ARate',
  title: {
    type: 'i18n',
    'zh-CN': '评分',
    'en-US': 'Rate',
  },
  description: {
    type: 'i18n',
    'zh-CN': '评分组件。',
    'en-US': 'Rate component.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://1x.antdv.com/components/rate-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'whether to allow clear when click again',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowHalf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'allowHalf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'whether to allow semi selection',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autoFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'character',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义字符',
            'en-US': 'Custom character of rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义字符',
            'en-US': 'custom character of rate',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'star 总数',
            'en-US': 'Star count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'star 总数',
            'en-US': 'star count',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 5,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'Default value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'default value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '只读',
            'en-US': 'Read only',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只读，无法进行交互',
            'en-US': 'read only, unable to interact',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tooltips',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义每项的提示信息',
            'en-US': 'tooltips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义每项的提示信息',
            'en-US': 'Customize tooltip by each character',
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前数',
            'en-US': 'Current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前数，受控值',
            'en-US': 'current value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
            'zh-CN': '失去焦点时的回调',
            'en-US': 'callback when component lose focus',
          },
          template:
            "onBlur(extParams) {\n  // callback when component lose focus\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选择时的回调',
            'en-US': 'callback when select value',
          },
          template:
            "onChange(extParams) {\n  // callback when select value\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获取焦点时的回调',
            'en-US': 'callback when component get focus',
          },
          template:
            "onFocus(extParams) {\n  // callback when component get focus\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onHoverChange',
          description: {
            type: 'i18n',
            'zh-CN': '鼠标经过时数值变化的回调',
            'en-US': 'callback when hover item',
          },
          template:
            "onHoverChange(extParams) {\n  // callback when hover item\n  console.log('onHoverChange', extParams)\n}",
        },
        {
          name: 'onKeydown',
          description: {
            type: 'i18n',
            'zh-CN': '按键回调',
            'en-US': 'callback when keydown on component',
          },
          template:
            "onKeydown(extParams) {\n  // callback when keydown on component\n  console.log('onKeydown', extParams)\n}",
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
        'zh-CN': '评分',
        'en-US': 'Rate',
      },
      screenshot: './screenshots/rate.webp',
      schema: {
        componentName: 'ARate',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
