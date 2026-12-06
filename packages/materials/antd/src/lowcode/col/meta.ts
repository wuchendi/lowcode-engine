import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (grid); see https://ant.design/components/grid-cn
const meta = {
  componentName: 'Col',
  title: {
    type: 'i18n',
    'zh-CN': '栅格 Col',
    'en-US': 'Grid Col',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://ant.design/components/grid-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'flex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'flex 布局属性',
            'en-US': 'Flex layout style',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "flex 布局属性。数字类型对应 'flex: n n auto'；字符串类型直接透传（例如纯数字字符串 'n' 对应 'flex: n 1 0'）",
            'en-US':
              "Flex layout style. Number for 'flex: n n auto', string is applied directly (e.g. pure number string 'n' for 'flex: n 1 0')",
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
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格左侧的间隔格数',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格左侧的间隔格数，间隔内不可以有栅格',
            'en-US': 'The number of cells to offset Col from the left',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'order',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格顺序',
            'en-US': 'Raster order',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格顺序',
            'en-US': 'Raster order',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'pull',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格向左移动格数',
            'en-US': 'pull',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格向左移动格数',
            'en-US': 'The number of cells that raster is moved to the left',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'push',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格向右移动格数',
            'en-US': 'push',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格向右移动格数',
            'en-US': 'The number of cells that raster is moved to the right',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格占位格数',
            'en-US': 'span',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格占位格数，为 0 时相当于 display: none',
            'en-US':
              'Raster number of cells to occupy, 0 corresponds to display: none',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'xs',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xs',
            'en-US': 'xs',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 < 576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen < 576px and also default setting, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sm',
            'en-US': 'Screen ≥ 576px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 576px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'md',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'md',
            'en-US': 'Screen ≥ 768px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 768px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 768px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'lg',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lg',
            'en-US': 'Screen ≥ 992px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 992px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 992px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xl',
            'en-US': 'Screen ≥ 1200px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 1200px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 1200px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xxl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xxl',
            'en-US': 'Screen ≥ 1600px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 1600px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 1600px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xxxl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xxxl',
            'en-US': 'Screen ≥ 1920px',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '窗口宽度 ≥ 1920px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              'screen ≥ 1920px, could be a span value or an object containing above props',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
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
        'zh-CN': '栅格 Col',
        'en-US': 'Grid Col',
      },
      screenshot: './screenshots/col.webp',
      schema: {
        componentName: 'Col',
        props: {
          span: 12,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
