import type {
  IPublicApiSetters,
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeRegisteredSetter,
} from '@cdlab996/lowcode-types'
import { createContent, isCustomView } from '@cdlab996/lowcode-utils'
import type { ReactNode } from 'react'

function getInitialFromSetter(setter: any) {
  return (
    (setter &&
      (setter.initial ||
        setter.Initial ||
        (setter.type && (setter.type.initial || setter.type.Initial)))) ||
    null
  ) // eslint-disable-line
}

export interface ISetters extends IPublicApiSetters {}

export class Setters implements ISetters {
  settersMap = new Map<
    string,
    IPublicTypeRegisteredSetter & {
      type: string
    }
  >()

  constructor(readonly viewName: string = 'global') {}

  getSetter = (type: string): IPublicTypeRegisteredSetter | null => {
    return this.settersMap.get(type) || null
  }

  registerSetter = (
    typeOrMaps:
      | string
      | { [key: string]: IPublicTypeCustomView | IPublicTypeRegisteredSetter },
    setter?: IPublicTypeCustomView | IPublicTypeRegisteredSetter,
  ) => {
    if (typeof typeOrMaps === 'object') {
      Object.keys(typeOrMaps).forEach((type) => {
        this.registerSetter(type, typeOrMaps[type])
      })
      return
    }
    if (!setter) {
      return
    }
    if (isCustomView(setter)) {
      setter = {
        component: setter,
        // todo: intl
        title:
          (setter as any).displayName || (setter as any).name || 'CustomSetter',
      }
    }
    if (!setter.initialValue) {
      const initial = getInitialFromSetter(setter.component)
      if (initial) {
        setter.initialValue = (field: IPublicModelSettingField) => {
          return initial.call(field, field.getValue())
        }
      }
    }
    this.settersMap.set(typeOrMaps, { type: typeOrMaps, ...setter })
  }

  getSettersMap = () => {
    return this.settersMap
  }

  createSetterContent = (
    setter: any,
    props: Record<string, any>,
  ): ReactNode => {
    if (typeof setter === 'string') {
      setter = this.getSetter(setter)
      if (!setter) {
        return null
      }
      if (setter.defaultProps) {
        props = {
          ...setter.defaultProps,
          ...props,
        }
      }
      setter = setter.component
    }

    // Fusion form components decide whether to use defaultValue via `'value' in props`
    if ('value' in props && typeof props.value === 'undefined') {
      // biome-ignore lint/performance/noDelete: the key must be absent, not undefined
      delete props.value
    }

    return createContent(setter, props)
  }
}
