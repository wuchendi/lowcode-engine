import type { ComponentType } from 'react'
import type { IPublicModelSettingField } from '../model'
import type { IPublicTypeTitleContent } from './'

/** The kinds of values in a schema */
export type SetterValueType =
  | 'JSExpression'
  | 'JSFunction'
  | 'JSSlot'
  | 'i18n'
  | 'array'
  | 'object'
  | 'string'
  | 'number'
  | 'boolean'

/** What the component of a setter gets, next to the `props` of the meta */
export interface SetterProps<T = unknown> {
  /**
   * What the field holds, or its default. None without either, if `mixed`, and
   * for a value that the user switched to this setter over, if it is not one
   * of its `valueTypes`
   */
  value?: T
  /** The default of the field */
  defaultValue?: unknown
  /** Writes the value; `undefined` removes it */
  onChange(value: T | undefined): void
  field: IPublicModelSettingField
  /** The field is that of several nodes, with different values */
  mixed?: boolean
  /** Little room: in the row of a list, or in a cell of such a row */
  compact?: 'row' | 'cell'
  placeholder?: string
  /** A copy of the `initialValue` of the meta or of the setter */
  getInitialValue(): T | undefined
}

/** An editor of values, for `setter` in the metas of components */
export interface Setter<T = any, P extends object = any> {
  /** What metas call it */
  name: string
  component: ComponentType<SetterProps<T> & P>
  /** Shown where the user can switch between setters, the name if not given */
  title?: IPublicTypeTitleContent
  /** Props that the meta need not give */
  defaultProps?: Partial<SetterProps<T> & P>
  /** What it can show and write; anything but expressions if not given */
  valueTypes?: SetterValueType[]
  /**
   * Whether it is the one for a value, where a meta lists several setters:
   * the first that accepts the value is shown.
   */
  accepts?(value: unknown, props: Partial<P>): boolean
  /** For a field without a value, when the user switches to this setter */
  initialValue?: T | ((field: IPublicModelSettingField, value?: unknown) => T)
  /** Offered for props whose meta lists no setters */
  recommend?: boolean
  /** Opens a dialog that takes the place of the component when switched to */
  open?(field: IPublicModelSettingField): void
}
