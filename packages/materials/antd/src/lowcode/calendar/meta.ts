import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (calendar); see https://ant.design/components/calendar-cn
const meta = {
  componentName: 'Calendar',
  title: '日历',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '是否全屏显示',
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
          tip: '是否显示周数列',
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
            'en-US': 'locale',
          },
          tip: '国际化配置',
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
          tip: '初始模式',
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
      title: '日历',
      screenshot: './screenshots/calendar.webp',
      schema: {
        componentName: 'Calendar',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
