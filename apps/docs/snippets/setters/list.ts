import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region array
export const array: FieldConfig = {
  name: 'tags',
  title: '标签',
  display: 'block',
  setter: {
    componentName: 'ArraySetter',
    props: {
      itemSetter: { componentName: 'StringSetter', initialValue: '新标签' },
    },
  },
}
// #endregion array

// #region records
export const records: FieldConfig = {
  name: 'columns',
  title: '列',
  display: 'block',
  setter: {
    componentName: 'ArraySetter',
    props: {
      itemSetter: {
        componentName: 'ObjectSetter',
        // 添加一项时的值
        initialValue: { title: '新的列', width: 100 },
        props: {
          config: {
            items: [
              // isRequired 的字段直接显示在行里
              {
                name: 'title',
                title: '标题',
                setter: 'StringSetter',
                isRequired: true,
              },
              {
                name: 'dataIndex',
                title: '字段',
                setter: 'StringSetter',
                isRequired: true,
              },
              // 其他的点铅笔后显示
              { name: 'width', title: '宽度', setter: 'NumberSetter' },
              { name: 'sortable', title: '可排序', setter: 'BoolSetter' },
            ],
          },
        },
      },
    },
  },
}
// #endregion records

// #region tree
export const tree: FieldConfig = {
  name: 'menu',
  title: '菜单',
  display: 'block',
  setter: {
    componentName: 'ArraySetter',
    props: {
      // 每一项多一个“子项”字段，用同样的方式编辑
      childrenKey: 'children',
      itemSetter: {
        componentName: 'ObjectSetter',
        initialValue: { label: '菜单' },
        props: {
          config: {
            items: [
              {
                name: 'label',
                title: '名称',
                setter: 'StringSetter',
                isRequired: true,
              },
            ],
          },
        },
      },
    },
  },
}
// #endregion tree

// #region object
export const object: FieldConfig = {
  name: 'pagination',
  title: '分页',
  display: 'block',
  setter: {
    componentName: 'ObjectSetter',
    props: {
      config: {
        items: [
          { name: 'pageSize', title: '每页条数', setter: 'NumberSetter' },
          { name: 'showTotal', title: '显示总数', setter: 'BoolSetter' },
        ],
      },
    },
  },
}
// #endregion object

// #region json
export const json: FieldConfig = {
  name: 'options',
  title: '图表配置',
  setter: 'JsonSetter',
}
// #endregion json
