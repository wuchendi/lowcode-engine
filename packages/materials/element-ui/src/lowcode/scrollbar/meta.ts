import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (scrollbar); see https://element.eleme.cn/#/zh-CN/component
const meta = {
  componentName: 'ElScrollbar',
  title: {
    type: 'i18n',
    'zh-CN': '滚动条',
    'en-US': 'Scrollbar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于替换浏览器原生滚动条。',
    'en-US': "Used to replace the browser's native scrollbar.",
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'native',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用原生滚动条样式',
            'en-US': 'native',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用原生滚动条样式',
            'en-US': 'whether to use the native scrollbar style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrapStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义样式',
            'en-US': 'Style of wrap container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义样式',
            'en-US': 'style of wrap container',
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
        name: 'wrapClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义类名',
            'en-US': 'Class of wrap container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义类名',
            'en-US': 'class of wrap container',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'viewStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的自定义样式',
            'en-US': 'Style of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的自定义样式',
            'en-US': 'style of view',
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
        name: 'viewClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的自定义类名',
            'en-US': 'Class of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的自定义类名',
            'en-US': 'class of view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'noresize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不响应容器尺寸变化',
            'en-US': 'noresize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '不响应容器尺寸变化，如果容器尺寸不会发生变化，最好设置它可以优化性能',
            'en-US':
              'do not respond to container size changes, if the container size does not change, it is better to set it to optimize performance',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的元素标签',
            'en-US': 'tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的元素标签',
            'en-US': 'element tag of the view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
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
        'zh-CN': '滚动条',
        'en-US': 'Scrollbar',
      },
      screenshot: './screenshots/scrollbar.webp',
      schema: {
        componentName: 'ElScrollbar',
        props: {
          style: {
            height: '120px',
          },
        },
        children: [
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容一',
          },
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容二',
          },
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容三',
          },
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容四',
          },
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容五',
          },
          {
            componentName: 'div',
            props: {
              style: {
                lineHeight: '36px',
              },
            },
            children: '内容六',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
