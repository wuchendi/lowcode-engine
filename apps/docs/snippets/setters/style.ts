import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region style
export const style: FieldConfig = {
  name: 'bodyStyle',
  title: '内容区样式',
  display: 'block',
  setter: {
    componentName: 'StyleSetter',
    props: {
      showModuleList: ['font', 'border'],
      isShowCssCode: false,
    },
  },
}
// #endregion style

// #region class-name
export const className: FieldConfig = {
  name: 'rootClassName',
  title: '类名',
  setter: 'ClassNameSetter',
}
// #endregion class-name
