import type { AssetsJson } from '@cdlab996/lowcode-types'

const name = '@cdlab996/lowcode-materials-antd'

export const assets: AssetsJson = {
  version: '1.0.0',
  packages: [
    {
      package: name,
      version: '4.1.0',
      library: 'Cdlab996LowcodeMaterialsAntd',
      urls: ['/runtime/antd/index.js'],
    },
  ],
  components: [
    {
      componentName: '',
      exportName: 'Cdlab996LowcodeMaterialsAntdMeta',
      url: '/runtime/antd/meta.js',
      package: { npm: name },
    },
  ],
  // 组件库面板的分组和分类；不写 sort，面板是空的
  sort: {
    groupList: ['Ant Design 组件'],
    categoryList: ['通用', '布局', '导航', '数据录入', '数据展示', '反馈'],
  },
}
