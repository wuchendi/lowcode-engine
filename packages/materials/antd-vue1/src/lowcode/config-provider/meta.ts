import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (config-provider); see https://1x.antdv.com/components/config-provider-cn/
const meta = {
  componentName: 'AConfigProvider',
  title: {
    type: 'i18n',
    'zh-CN': '全局化配置',
    'en-US': 'ConfigProvider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为组件提供统一的全局化配置。',
    'en-US':
      'ConfigProvider provides a uniform configuration support for components.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://1x.antdv.com/components/config-provider-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoInsertSpaceInButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '设置为 false 时',
            'en-US': 'autoInsertSpaceInButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置为 false 时，移除按钮中 2 个汉字之间的空格',
            'en-US':
              'Set false to remove space between 2 chinese characters on Button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'csp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'csp',
            'en-US': 'Content Security Policy config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Content Security Policy 配置',
            'en-US': 'Set Content Security Policy config',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'renderEmpty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义组件空状态',
            'en-US': 'Empty content of components',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义组件空状态。参考 空状态',
            'en-US': 'set empty content of components. Ref Empty',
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
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出框',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '弹出框（Select, Tooltip, Menu 等等）渲染父节点，默认渲染到 body 上。',
            'en-US':
              'to set the container of the popup element. The default is to create a div element in body.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '语言包配置',
            'en-US': 'Language package setting',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '语言包配置，语言包可到 ant-design-vue/es/locale 目录下寻找',
            'en-US':
              'language package setting, you can find the packages in ant-design-vue/es/locale',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'pageHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'pageHeader',
            'en-US': 'pageHeader',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '统一设置 pageHeader 的 ghost，参考 pageHeader',
            'en-US': 'Unify the ghost of pageHeader ,Ref [pageHeader](',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'transformCellText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'transformCellText',
            'en-US': 'transformCellText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Table 数据渲染前可以再次改变，一般用户空数据的默认配置',
            'en-US':
              'Table data can be changed again before rendering. The default configuration of general user empty data.',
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
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '全局化配置',
        'en-US': 'ConfigProvider',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AConfigProvider',
        children: [
          {
            componentName: 'div',
            props: {},
            children: [
              {
                componentName: 'AButton',
                props: {},
                children: '按钮',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
