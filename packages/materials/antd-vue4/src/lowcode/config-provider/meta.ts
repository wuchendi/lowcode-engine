import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (config-provider); see https://antdv.com/components/config-provider-cn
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
  docUrl: 'https://antdv.com/components/config-provider-cn',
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
        name: 'componentSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'antd 组件大小',
            'en-US': 'Config antd component size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 antd 组件大小',
            'en-US': 'Config antd component size',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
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
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本展示方向',
            'en-US': 'Direction of layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置文本展示方向。 示例',
            'en-US': 'Set direction of layout. See demo',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'ltr',
                value: 'ltr',
              },
              {
                title: 'rtl',
                value: 'rtl',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'ltr',
      },
      {
        name: 'dropdownMatchSelectWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单和选择器同宽',
            'en-US': 'dropdownMatchSelectWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '下拉菜单和选择器同宽。默认将设置 min-width，当值小于选择框宽度时会被忽略。false 时会关闭虚拟滚动',
            'en-US':
              'Determine whether the dropdown menu and the select input are the same width. Default set min-width same as input. Will ignore when value less than select width. false will disable virtual scroll',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'form',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Form 组件的通用属性',
            'en-US': 'Form common props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Form 组件的通用属性',
            'en-US': 'Set Form common props',
          },
        },
        setter: 'JsonSetter',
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
        name: 'getTargetContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getTargetContainer',
            'en-US': 'Config Affix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置 Affix、Anchor 滚动监听容器。',
            'en-US': 'Config Affix, Anchor scroll target container',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'input',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Input 组件的通用属性',
            'en-US': 'Input common props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Input 组件的通用属性',
            'en-US': 'Set Input common props',
          },
        },
        setter: 'JsonSetter',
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
            'en-US':
              'Unify the ghost of pageHeader ,Ref [pageHeader]\\(&lt;(/components/page-header)>',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'prefixCls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '统一样式前缀',
            'en-US': 'Prefix class',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置统一样式前缀。注意：需要配合 less 变量 @ant-prefix 使用',
            'en-US': 'set prefix class',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'ant',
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
        name: 'space',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Space 的 size',
            'en-US': 'Space size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Space 的 size，参考 Space',
            'en-US': 'Set Space size, ref Space',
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
      {
        name: 'virtual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'false 时关闭虚拟滚动',
            'en-US': 'virtual',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 false 时关闭虚拟滚动',
            'en-US': 'Disable virtual scroll when set to false',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'wave',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水波纹特效',
            'en-US': 'Config wave effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置水波纹特效',
            'en-US': 'Config wave effect',
          },
        },
        setter: 'JsonSetter',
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
