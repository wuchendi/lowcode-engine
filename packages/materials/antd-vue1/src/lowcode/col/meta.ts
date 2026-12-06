import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (grid); see https://1x.antdv.com/components/grid-cn/
const meta = {
  componentName: 'ACol',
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
  docUrl: 'https://1x.antdv.com/components/grid-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'flex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'flex 布局填充',
            'en-US': 'flex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'flex 布局填充',
            'en-US': 'the layout fill of flex',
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
            'en-US': 'the number of cells to offset Col from the left',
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
            'zh-CN': '栅格顺序，flex 布局模式下有效',
            'en-US': 'raster order, used in flex layout mode',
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
            'en-US': 'the number of cells that raster is moved to the left',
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
            'en-US': 'the number of cells that raster is moved to the right',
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
              'raster number of cells to occupy, 0 corresponds to display: none',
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
            'zh-CN': '<576px 响应式栅格',
            'en-US': 'xs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '<576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '<576px and also default setting, could be a span value or an object containing above props',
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
            'zh-CN': '≥576px 响应式栅格',
            'en-US': '≥576px',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '≥576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '≥576px, could be a span value or an object containing above props',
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
            'zh-CN': '≥768px 响应式栅格',
            'en-US': '≥768px',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '≥768px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '≥768px, could be a span value or an object containing above props',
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
            'zh-CN': '≥992px 响应式栅格',
            'en-US': '≥992px',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '≥992px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '≥992px, could be a span value or an object containing above props',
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
            'zh-CN': '≥1200px 响应式栅格',
            'en-US': '≥1200px',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '≥1200px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '≥1200px, could be a span value or an object containing above props',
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
            'zh-CN': '≥1600px 响应式栅格',
            'en-US': '≥1600px',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '≥1600px 响应式栅格，可为栅格数或一个包含其他属性的对象',
            'en-US':
              '≥1600px, could be a span value or an object containing above props',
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
        componentName: 'ACol',
        props: {
          span: 12,
        },
        children: [
          {
            componentName: 'div',
            props: {},
            children: 'col',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
