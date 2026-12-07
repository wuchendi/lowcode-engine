import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (collapse); see https://vant-ui.github.io/vant/#/zh-CN/collapse
const meta = {
  componentName: 'VanCollapseItem',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板 CollapseItem',
    'en-US': 'Collapse CollapseItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/collapse',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '唯一标识符',
            'en-US': 'Name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '唯一标识符，默认为索引值',
            'en-US': 'Name',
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
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题栏左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标题栏左侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题栏大小',
            'en-US': 'Title size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题栏大小，可选值为 large',
            'en-US': 'Title size, can be set to large',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题栏左侧内容',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题栏左侧内容',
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
            'zh-CN': '标题栏右侧内容',
            'en-US': 'Right text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题栏右侧内容',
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
            'zh-CN': '标题栏描述信息',
            'en-US': 'Description below the title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题栏描述信息',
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
        name: 'isLink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'isLink',
            'en-US': 'isLink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示标题栏右侧箭头并开启点击反馈',
            'en-US': 'Whether to show link icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用面板',
            'en-US': 'Whether to disabled collapse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用面板',
            'en-US': 'Whether to disabled collapse',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为只读状态',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为只读状态，只读状态下无法操作面板',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lazyRender',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在首次展开时才渲染面板内容',
            'en-US': 'Whether to lazy render util opened',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        setter: 'StringSetter',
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
        setter: 'StringSetter',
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'right-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题栏右侧图标',
            'en-US': 'Custom header right icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题栏右侧图标',
            'en-US': 'Custom header right icon',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanCollapse'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '折叠面板 CollapseItem',
        'en-US': 'Collapse CollapseItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanCollapseItem',
        props: {},
        children: '折叠面板',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
