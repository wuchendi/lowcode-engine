import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (page-header); see https://1x.antdv.com/components/page-header-cn/
const meta = {
  componentName: 'APageHeader',
  title: {
    type: 'i18n',
    'zh-CN': '页头',
    'en-US': 'PageHeader',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '页头位于页容器中，页容器顶部，起到了内容概览和引导页级操作的作用。包括由面包屑、标题、页面内容简介、页面级操作等、页面级导航组成。',
    'en-US':
      'The header can be used to declare the page topic, display important information about the page that the user is interested in, and carry the action items related to the current page (including page-level operations, inter-page navigation, etc.)',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/page-header-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题文字',
            'en-US': 'Custom title text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题文字',
            'en-US': 'custom title text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'subTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的二级标题文字',
            'en-US': 'Custom subTitle text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的二级标题文字',
            'en-US': 'custom subTitle text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ghost',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'pageHeader 的类型',
            'en-US': 'PageHeader type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'pageHeader 的类型，将会改变背景颜色',
            'en-US': 'PageHeader type, will change background color',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题栏旁的头像',
            'en-US': 'avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题栏旁的头像',
            'en-US': 'Avatar next to the title bar',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'backIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 back icon',
            'en-US': 'Custom back icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 back icon ，如果为 false 不渲染 back icon',
            'en-US':
              'custom back icon, if false the back icon will not be displayed',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'tags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tags',
            'en-US': 'tags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'title 旁的 tag 列表',
            'en-US': 'Tag list next to title',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作区',
            'en-US': 'Operating area',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '操作区，位于 title 行的行尾',
            'en-US': 'Operating area, at the end of the line of the title line',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'breadcrumb',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面包屑的配置',
            'en-US': 'Breadcrumb configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面包屑的配置',
            'en-US': 'Breadcrumb configuration',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'PageHeader 的页脚',
            'en-US': "PageHeader's footer",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'PageHeader 的页脚，一般用于渲染 TabBar',
            'en-US': "PageHeader's footer, generally used to render TabBar",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onBack',
          description: {
            type: 'i18n',
            'zh-CN': '返回按钮的点击事件',
            'en-US': 'back icon click event',
          },
          template:
            "onBack(extParams) {\n  // back icon click event\n  console.log('onBack', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '页头',
        'en-US': 'PageHeader',
      },
      screenshot: './screenshots/page-header.webp',
      schema: {
        componentName: 'APageHeader',
        props: {
          title: '页面标题',
          subTitle: '副标题',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
