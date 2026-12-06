import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (cell); see https://vant-ui.github.io/vant/#/zh-CN/cell
const meta = {
  componentName: 'VanCell',
  title: {
    type: 'i18n',
    'zh-CN': '单元格',
    'en-US': 'Cell',
  },
  description: {
    type: 'i18n',
    'zh-CN': '单元格为列表中的单个展示项。',
    'en-US': 'The cell is a single display item in the list.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/cell',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧标题',
            'en-US': 'Title',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧内容',
            'en-US': 'Right text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧内容',
            'en-US': 'Right text',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题下方的描述信息',
            'en-US': 'Description below the title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题下方的描述信息',
            'en-US': 'Description below the title',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单元格大小',
            'en-US': 'Size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单元格大小，可选值为 large normal',
            'en-US': 'Size, can be set to large normal',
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
                title: 'normal',
                value: 'normal',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Left Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tag',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '根节点对应的 HTML 标签名',
            'en-US': 'Custom element tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
      {
        name: 'url',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'to',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击后跳转的目标路由对象',
            'en-US': 'to',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击后跳转的目标路由对象，等同于 Vue Router 的 to 属性',
            'en-US':
              'The target route should navigate to when clicked on, same as the to prop of Vue Router',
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
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'Whether to show inner border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'replace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在跳转时替换当前页面历史',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在跳转时替换当前页面历史',
            'en-US': 'If true, the navigation will not leave a history record',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clickable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启点击反馈',
            'en-US': 'clickable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启点击反馈',
            'en-US': 'Whether to show click feedback when clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'isLink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'isLink',
            'en-US': 'isLink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示右侧箭头并开启点击反馈',
            'en-US': 'Whether to show link icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示表单必填星号',
            'en-US': 'required',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示表单必填星号',
            'en-US': 'Whether to show required mark',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使内容垂直居中',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使内容垂直居中',
            'en-US': 'Whether to center content vertically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'arrowDirection',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '箭头方向',
            'en-US': 'arrowDirection',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '箭头方向，可选值为 left up down',
            'en-US': 'Can be set to left up down',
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
                title: 'up',
                value: 'up',
              },
              {
                title: 'down',
                value: 'down',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'titleStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧标题额外样式',
            'en-US': 'Title style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧标题额外样式',
            'en-US': 'Title style',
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
        name: 'titleClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧标题额外类名',
            'en-US': 'Title className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧标题额外类名',
            'en-US': 'Title className',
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
        name: 'valueClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧内容额外类名',
            'en-US': 'Value className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧内容额外类名',
            'en-US': 'Value className',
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
        name: 'labelClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述信息额外类名',
            'en-US': 'Label className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述信息额外类名',
            'en-US': 'Label className',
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
        name: 'right-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧图标',
            'en-US': 'Custom right icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧图标',
            'en-US': 'Custom right icon',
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
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义单元格最右侧的额外内容',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义单元格最右侧的额外内容',
            'en-US': 'Custom extra content on the right',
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
            'zh-CN': '点击单元格时触发',
            'en-US': 'Emitted when cell is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when cell is clicked\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单元格',
        'en-US': 'Cell',
      },
      screenshot: './screenshots/cell.webp',
      schema: {
        componentName: 'VanCell',
        props: {
          title: '单元格',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
