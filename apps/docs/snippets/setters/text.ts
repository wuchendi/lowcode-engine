import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region string
export const string: FieldConfig = {
  name: 'title',
  title: '标题',
  setter: {
    componentName: 'StringSetter',
    props: { placeholder: '不超过 20 个字' },
  },
}
// #endregion string

// #region textarea
export const textarea: FieldConfig = {
  name: 'description',
  title: '描述',
  display: 'block',
  setter: {
    componentName: 'TextAreaSetter',
    props: { placeholder: '可以换行' },
  },
}
// #endregion textarea

// #region number
export const number: FieldConfig = {
  name: 'width',
  title: '宽度',
  setter: {
    componentName: 'NumberSetter',
    props: { min: 0, max: 1000, step: 10, units: 'px' },
  },
}
// #endregion number

// #region i18n
export const i18n: FieldConfig = {
  name: 'label',
  title: '文字',
  setter: [
    { componentName: 'StringSetter', title: '文字' },
    { componentName: 'I18nSetter', title: '多语言' },
  ],
}
// #endregion i18n

// #region title
export const title: FieldConfig = {
  name: 'header',
  title: '页头',
  defaultValue: '未命名',
  setter: { componentName: 'TitleSetter', props: { defaultChecked: false } },
}
// #endregion title
