import type {
  IPublicApiSetters,
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeDisposable,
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

type Registered = IPublicTypeRegisteredSetter & { type: string }

const last = (all: Registered[] = []) => all[all.length - 1] ?? null

export interface ISetters extends IPublicApiSetters {}

export class Setters implements ISetters {
  /** The registrations of each name: the last one counts */
  private readonly registered = new Map<string, Registered[]>()

  getSetter = (type: string): Registered | null =>
    last(this.registered.get(type))

  registerSetter = (
    typeOrMaps:
      | string
      | { [key: string]: IPublicTypeCustomView | IPublicTypeRegisteredSetter },
    setter?: IPublicTypeCustomView | IPublicTypeRegisteredSetter,
  ): IPublicTypeDisposable => {
    if (typeof typeOrMaps === 'object') {
      const releases = Object.entries(typeOrMaps).map(([type, item]) =>
        this.registerSetter(type, item),
      )
      return () => {
        for (const release of releases) release()
      }
    }
    if (!setter) return () => {}
    return this.register({ type: typeOrMaps, ...normalize(setter) })
  }

  private register(setter: Registered) {
    const { type } = setter
    const all = this.registered.get(type) ?? []
    this.registered.set(type, all)
    all.push(setter)
    return () => {
      const i = all.indexOf(setter)
      if (i > -1) all.splice(i, 1)
      if (!all.length && this.registered.get(type) === all)
        this.registered.delete(type)
    }
  }

  getSettersMap = () =>
    new Map([...this.registered].map(([type, all]) => [type, last(all)!]))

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

function normalize(
  setter: IPublicTypeCustomView | IPublicTypeRegisteredSetter,
): IPublicTypeRegisteredSetter {
  const registered: IPublicTypeRegisteredSetter = isCustomView(setter)
    ? {
        component: setter,
        // todo: intl
        title:
          (setter as any).displayName || (setter as any).name || 'CustomSetter',
      }
    : { ...setter }
  if (!registered.initialValue) {
    const initial = getInitialFromSetter(registered.component)
    if (initial) {
      registered.initialValue = (field: IPublicModelSettingField) =>
        initial.call(field, field.getValue())
    }
  }
  return registered
}
