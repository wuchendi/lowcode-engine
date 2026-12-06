import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (calendar); see https://ant.design/components/calendar-cn
const meta = {
  componentName: 'Calendar',
  title: {
    type: 'i18n',
    'zh-CN': '日历',
    'en-US': 'Calendar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '按照日历形式展示数据的容器。',
    'en-US': 'A container that displays data in calendar form.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/calendar-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'fullscreen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否全屏显示',
            'en-US': 'fullscreen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否全屏显示',
            'en-US': 'Whether to display in full-screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showWeek',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示周数列',
            'en-US': 'showWeek',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示周数列',
            'en-US': 'Whether to display week number',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': "The calendar's locale",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': "The calendar's locale",
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始模式',
            'en-US': 'mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始模式',
            'en-US': 'The display mode of the calendar',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'month',
                value: 'month',
              },
              {
                title: 'year',
                value: 'year',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'month',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '日历',
        'en-US': 'Calendar',
      },
      screenshot: './screenshots/calendar.webp',
      schema: {
        componentName: 'Calendar',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
