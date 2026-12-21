import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region bool
export const bool: FieldConfig = {
  name: 'disabled',
  title: '禁用',
  setter: 'BoolSetter',
}
// #endregion bool

// #region select
export const select: FieldConfig = {
  name: 'size',
  title: '尺寸',
  setter: {
    componentName: 'SelectSetter',
    props: {
      options: [
        { title: '大', value: 'large' },
        { title: '中', value: 'middle' },
        { title: '小', value: 'small' },
      ],
      hasClear: true,
    },
  },
}
// #endregion select

// #region select-multiple
export const selectMultiple: FieldConfig = {
  name: 'features',
  title: '功能',
  setter: {
    componentName: 'SelectSetter',
    props: {
      mode: 'multiple',
      options: [
        { title: '复制', value: 'copy' },
        { title: '粘贴', value: 'paste' },
        { title: '导出 PDF', value: 'pdf' },
      ],
    },
  },
}
// #endregion select-multiple

// #region select-group
export const selectGroup: FieldConfig = {
  name: 'chart',
  title: '图表',
  setter: {
    componentName: 'SelectSetter',
    props: {
      options: [
        {
          title: '比较',
          children: [
            { title: '柱状图', value: 'column' },
            { title: '条形图', value: 'bar' },
          ],
        },
        {
          title: '占比',
          children: [
            { title: '饼图', value: 'pie' },
            { title: '环形图', value: 'ring' },
          ],
        },
      ],
    },
  },
}
// #endregion select-group

// #region radio
export const radio: FieldConfig = {
  name: 'align',
  title: '对齐',
  setter: {
    componentName: 'RadioGroupSetter',
    props: {
      options: [
        { title: '左', value: 'left' },
        { title: '中', value: 'center' },
        { title: '右', value: 'right' },
      ],
    },
  },
}
// #endregion radio

// #region color
export const color: FieldConfig = {
  name: 'color',
  title: '颜色',
  setter: { componentName: 'ColorSetter', props: { placeholder: '#1677ff' } },
}
// #endregion color

// #region icon
export const icon: FieldConfig = {
  name: 'icon',
  title: '图标',
  setter: { componentName: 'CIconSetter', props: { library: 'antd' } },
}
// #endregion icon

// #region icon-slot
export const iconSlot: FieldConfig = {
  name: 'prefix',
  title: '前缀图标',
  setter: {
    componentName: 'CIconSetter',
    props: { library: 'antd', component: 'Icon' },
  },
}
// #endregion icon-slot
