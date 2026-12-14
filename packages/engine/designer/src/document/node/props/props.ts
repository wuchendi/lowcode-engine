import type {
  IBaseModelProps,
  IPublicTypeCompositeValue,
  IPublicTypePropsList,
  IPublicTypePropsMap,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { uniqueId } from '@cdlab996/lowcode-utils'
import { computed, ref, shallowReactive } from '@vue/reactivity'
import type { INode } from '../node'
import type { IProp } from './prop'
import { Prop, UNSET } from './prop'

interface ExtrasObject {
  [key: string]: any
}

export const EXTRA_KEY_PREFIX = '___'
export function getConvertedExtraKey(key: string): string {
  if (!key) {
    return ''
  }
  let _key = key
  if (key.indexOf('.') > 0) {
    _key = key.split('.')[0]
  }
  return EXTRA_KEY_PREFIX + _key + EXTRA_KEY_PREFIX + key.slice(_key.length)
}
export function getOriginalExtraKey(key: string): string {
  return key.replace(new RegExp(`${EXTRA_KEY_PREFIX}`, 'g'), '')
}

export interface IPropParent {
  readonly props: IProps

  readonly owner: INode

  get path(): string[]

  delete(prop: IProp): void
}

export interface IProps extends Props {}

export class Props
  implements
    Omit<
      IBaseModelProps<IProp>,
      'getExtraProp' | 'getExtraPropValue' | 'setExtraPropValue' | 'node'
    >,
    IPropParent
{
  readonly id = uniqueId('props')

  private readonly items: IProp[] = shallowReactive([])

  private readonly _maps = computed((): Map<string, Prop> => {
    const maps = new Map()
    for (const prop of this.items) {
      if (prop.key) {
        maps.set(prop.key, prop)
      }
    }
    return maps
  })

  private get maps() {
    return this._maps.value
  }

  readonly path = []

  get props(): IProps {
    return this
  }

  readonly owner: INode

  /**
   * Number of elements
   */
  get size() {
    return this.items.length
  }

  private readonly _type = ref<'map' | 'list'>('map')

  get type() {
    return this._type.value
  }

  private purged = false

  constructor(
    owner: INode,
    value?: IPublicTypePropsMap | IPublicTypePropsList | null,
    extras?: ExtrasObject,
  ) {
    this.owner = owner
    this.items.push(...this.create(value, extras))
  }

  private create(
    value?: IPublicTypePropsMap | IPublicTypePropsList | null,
    extras?: ExtrasObject,
  ): IProp[] {
    let items: IProp[] = []
    if (Array.isArray(value)) {
      this._type.value = 'list'
      items = value.map(
        (item, idx) =>
          new Prop(this, item.value, item.name || idx, item.spread),
      )
    } else {
      this._type.value = 'map'
      if (value != null) {
        items = Object.keys(value).map((key) => new Prop(this, value[key], key))
      }
    }
    if (extras) {
      Object.keys(extras).forEach((key) => {
        items.push(
          new Prop(this, (extras as any)[key], getConvertedExtraKey(key)),
        )
      })
    }
    return items
  }

  import(
    value?: IPublicTypePropsMap | IPublicTypePropsList | null,
    extras?: ExtrasObject,
  ) {
    const originItems = this.items.slice()
    this.items.splice(0, this.items.length, ...this.create(value, extras))
    originItems.forEach((item) => item.purge())
  }

  merge(value: IPublicTypePropsMap, extras?: IPublicTypePropsMap) {
    Object.keys(value).forEach((key) => {
      this.query(key, true)!.setValue(value[key])
      this.query(key, true)!.setupItems()
    })
    if (extras) {
      Object.keys(extras).forEach((key) => {
        this.query(getConvertedExtraKey(key), true)!.setValue(extras[key])
        this.query(getConvertedExtraKey(key), true)!.setupItems()
      })
    }
  }

  export(stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Save): {
    props?: IPublicTypePropsMap | IPublicTypePropsList
    extras?: ExtrasObject
  } {
    if (this.items.length < 1) {
      return {}
    }
    let allProps = {} as any
    let props: any = {}
    const extras: any = {}
    if (this.type === 'list') {
      props = []
      this.items.forEach((item) => {
        let value = item.export(stage)
        let name = item.key as string
        if (
          name &&
          typeof name === 'string' &&
          name.startsWith(EXTRA_KEY_PREFIX)
        ) {
          name = getOriginalExtraKey(name)
          extras[name] = value
        } else {
          props.push({
            spread: item.spread,
            name,
            value,
          })
        }
      })
    } else {
      this.items.forEach((item) => {
        let name = item.key as string
        if (name == null || item.isUnset() || item.isVirtual()) return
        let value = item.export(stage)
        if (value !== undefined) {
          allProps[name] = value
        }
      })
      Object.keys(allProps).forEach((name) => {
        const value = allProps[name]
        if (typeof name === 'string' && name.startsWith(EXTRA_KEY_PREFIX)) {
          name = getOriginalExtraKey(name)
          extras[name] = value
        } else {
          props[name] = value
        }
      })
    }

    return { props, extras }
  }

  /**
   * Query a prop by path
   *
   * @param createIfNone whether to create one if it does not exist
   */
  query(path: string, createIfNone = true): IProp | null {
    return this.get(path, createIfNone)
  }

  /**
   * Get a prop; if it does not exist, get a temporary one to write to
   * @param createIfNone whether to create one if it does not exist
   */
  get(path: string, createIfNone = false): IProp | null {
    let entry = path
    let nest = ''
    const i = path.indexOf('.')
    if (i > 0) {
      nest = path.slice(i + 1)
      if (nest) {
        entry = path.slice(0, i)
      }
    }

    let prop = this.maps.get(entry)
    if (!prop && createIfNone) {
      prop = new Prop(this, UNSET, entry)
      this.items.push(prop)
    }

    if (prop) {
      return nest ? prop.get(nest, createIfNone) : prop
    }

    return null
  }

  /**
   * Delete an item
   */
  delete(prop: IProp): void {
    const i = this.items.indexOf(prop)
    if (i > -1) {
      this.items.splice(i, 1)
      prop.purge()
    }
  }

  /**
   * Delete a key
   */
  deleteKey(key: string): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i]
      if (item.key === key) {
        item.purge()
        this.items.splice(i, 1)
      }
    }
  }

  /**
   * Add a value
   */
  add(
    value: IPublicTypeCompositeValue | null,
    key?: string | number,
    spread = false,
    options: any = {},
  ): IProp {
    const prop = new Prop(this, value, key, spread, options)
    this.items.push(prop)
    return prop
  }

  /**
   * Whether the key exists
   */
  has(key: string): boolean {
    return this.maps.has(key)
  }

  /**
   * Iterator
   */
  [Symbol.iterator](): { next(): { value: IProp } } {
    let index = 0
    const { items } = this
    const length = items.length || 0
    return {
      next() {
        if (index < length) {
          return {
            value: items[index++],
            done: false,
          }
        }
        return {
          value: undefined as any,
          done: true,
        }
      },
    }
  }

  /**
   * Iterate
   */
  forEach(fn: (item: IProp, key: number | string | undefined) => void): void {
    this.items.forEach((item) => {
      return fn(item, item.key)
    })
  }

  /**
   * Iterate
   */
  map<T>(fn: (item: IProp, key: number | string | undefined) => T): T[] | null {
    return this.items.map((item) => {
      return fn(item, item.key)
    })
  }

  filter(fn: (item: IProp, key: number | string | undefined) => boolean) {
    return this.items.filter((item) => {
      return fn(item, item.key)
    })
  }

  /**
   * Purge and destroy
   */
  purge() {
    if (this.purged) {
      return
    }
    this.purged = true
    this.items.forEach((item) => item.purge())
  }

  /**
   * Get a prop; if it does not exist, get a temporary one to write to
   * @param createIfNone whether to create one if it does not exist
   */
  getProp(path: string, createIfNone = true): IProp | null {
    return this.query(path, createIfNone) || null
  }

  /**
   * Get a single prop value
   */
  getPropValue(path: string): any {
    return this.getProp(path, false)?.value
  }

  /**
   * Set a single prop value
   */
  setPropValue(path: string, value: any) {
    this.getProp(path, true)!.setValue(value)
  }

  /**
   * Get the node owning these props
   */
  getNode() {
    return this.owner
  }
}
