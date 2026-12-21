/** The written pages, in reading order. */
export const sections = [
  {
    text: '入门',
    items: [
      { text: '介绍', link: '/start/introduction' },
      { text: '做第一个页面', link: '/start/first-page' },
      { text: '搭建自己的设计器', link: '/start/quick-start' },
    ],
  },
  {
    text: '使用设计器',
    items: [
      { text: '界面', link: '/guide/overview' },
      { text: '组件库和画布', link: '/guide/canvas' },
      { text: '设置属性', link: '/guide/settings' },
      { text: '绑定变量和事件', link: '/guide/binding' },
      { text: '源码面板', link: '/guide/code' },
      { text: '数据源面板', link: '/guide/data-source' },
      { text: '页面和低代码组件', link: '/guide/pages' },
      { text: '区块', link: '/guide/blocks' },
      { text: '保存、预览和出码', link: '/guide/publish' },
    ],
  },
  {
    text: '教程',
    items: [
      { text: '用户列表：请求、表格和搜索', link: '/tutorial/table' },
      { text: '新增成员：弹窗、表单和校验', link: '/tutorial/dialog' },
      { text: '列表到详情：循环和页面跳转', link: '/tutorial/pages' },
      { text: '写一个插件：页面检查', link: '/tutorial/plugin' },
      { text: '做一个物料：折叠面板', link: '/tutorial/material' },
    ],
  },
  {
    text: '页面代码',
    items: [
      { text: 'React', link: '/page-code/react' },
      { text: 'Vue', link: '/page-code/vue' },
      { text: '绑定里的 this', link: '/page-code/this' },
      { text: '数据源', link: '/page-code/data-source' },
      { text: '多语言', link: '/page-code/i18n' },
    ],
  },
  {
    text: '扩展设计器',
    items: [
      { text: '插件', link: '/extend/plugins' },
      { text: '工作台', link: '/extend/workbench' },
      { text: '画布和节点', link: '/extend/canvas' },
      { text: '事件、命令和快捷键', link: '/extend/events' },
      { text: '写一个设置器', link: '/extend/setters' },
    ],
  },
  {
    text: '设置器',
    items: [
      { text: '总览', link: '/setters/' },
      { text: '文本和数字', link: '/setters/text' },
      { text: '选择', link: '/setters/choice' },
      { text: '日期和时间', link: '/setters/date' },
      { text: '列表和对象', link: '/setters/list' },
      { text: '样式', link: '/setters/style' },
      { text: '插槽、函数和变量', link: '/setters/code' },
    ],
  },
  {
    text: '接入物料',
    items: [
      { text: '第一个物料', link: '/materials/first-material' },
      { text: '组件描述', link: '/materials/meta' },
      { text: '资产包', link: '/materials/assets' },
      { text: '构建器', link: '/materials/builder' },
    ],
  },
  {
    text: '保存和运行',
    items: [
      { text: '项目存储', link: '/run/project' },
      { text: '预览和渲染', link: '/run/render' },
      { text: '出码', link: '/run/codegen' },
    ],
  },
  {
    text: '协议',
    items: [
      { text: 'schema 总览', link: '/protocol/' },
      { text: '项目', link: '/protocol/project' },
      { text: '页面和低代码组件', link: '/protocol/root' },
      { text: '节点', link: '/protocol/node' },
      { text: '表达式、函数和插槽', link: '/protocol/values' },
      { text: '数据源', link: '/protocol/data-source' },
    ],
  },
  {
    text: '设计原理',
    items: [
      { text: '整体设计', link: '/design/overview' },
      { text: '文档模型', link: '/design/model' },
      { text: '画布', link: '/design/canvas' },
      { text: '渲染和出码', link: '/design/render' },
    ],
  },
  {
    text: '迁移',
    items: [
      { text: '从官方 1.x', link: '/migration/from-1x' },
      { text: '从 3.x', link: '/migration/from-3x' },
    ],
  },
  {
    text: '常见问题',
    items: [{ text: '常见问题', link: '/faq' }],
  },
]

/** The API, by module. */
export const apiSections = [
  {
    text: '引擎',
    items: [
      { text: '总览', link: '/api/' },
      { text: '引擎', link: '/api/engine' },
      { text: '配置', link: '/api/config' },
      { text: '插件', link: '/api/plugins' },
      { text: '事件、命令和快捷键', link: '/api/events' },
    ],
  },
  {
    text: '界面和物料',
    items: [
      { text: '工作台', link: '/api/workbench' },
      { text: '画布', link: '/api/canvas' },
      { text: '拖拽', link: '/api/drag' },
      { text: '物料', link: '/api/material' },
      { text: '设置器和字段', link: '/api/setters' },
    ],
  },
  {
    text: '模型',
    items: [
      { text: '项目', link: '/api/project' },
      { text: '页面', link: '/api/document' },
      { text: '节点', link: '/api/node' },
      { text: '属性', link: '/api/props' },
      { text: '选区和历史', link: '/api/selection' },
    ],
  },
  {
    text: '类型',
    items: [{ text: '全部类型（英文）', link: '/reference/' }],
  },
]
