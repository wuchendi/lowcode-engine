/** A setter of a meta: a name, or a config with props. */
type Setter = string | { componentName: string; props?: Record<string, any> }
interface Prop {
  name: string
  setter: Setter | Setter[]
  defaultValue?: unknown
}
type Metas = Record<string, { default: { configure?: unknown } }>

export const listOf = (setter: Prop['setter'] | undefined) =>
  [setter ?? []].flat() as Setter[]
export const nameOf = (setter: Setter) =>
  typeof setter === 'string' ? setter : setter.componentName
const configOf = (setter: Setter) =>
  typeof setter === 'string' ? {} : (setter.props ?? {})

/** The props of a component, by name. */
export function propsOf(metas: Metas, component: string) {
  const meta = Object.values(metas).find(
    ({ default: m }) => (m as any).componentName === component,
  )?.default
  const props = ((meta?.configure as any)?.props ?? []) as Prop[]
  return Object.fromEntries(props.map((p) => [p.name, p]))
}

/** The prop `Component.prop` (the component may have a dot: `Form.Item`). */
export function propOf(metas: Metas, path: string): Prop | undefined {
  const at = path.lastIndexOf('.')
  return propsOf(metas, path.slice(0, at))[path.slice(at + 1)]
}

/** The names of the setters of `Component.prop`. */
export const settersOf = (metas: Metas, path: string) =>
  listOf(propOf(metas, path)?.setter).map(nameOf)

/** The fields of the records of `Component.prop`, the required ones with a star. */
export const fieldsOf = (metas: Metas, path: string): string[] =>
  (
    configOf(listOf(propOf(metas, path)?.setter)[0]).itemSetter?.props?.config
      .items ?? []
  ).map((f: any) => f.name + (f.isRequired ? '*' : ''))

const ICONS = ['element', 'element-plus', 'vant', 'antd', 'antd3']
/** Setters of a value that is no list. */
const SCALAR =
  /^(String|TextArea|Number|Bool|Color|Select|RadioGroup|CIcon)Setter$/
/** Setters writing a string. */
const STRING = /^(String|TextArea|Color|Select|RadioGroup|CIcon)Setter$/
/** The state of a component: written into the page, it could not change any more. */
const STATE =
  /^(v-model(:.*)?|value|checked|open|visible|show|current|currentPage)$/

const hasTitles = (title: any): boolean =>
  !!(title?.['zh-CN'] && title['en-US']) ||
  (!!title?.label && hasTitles(title.label))

/** Checks the setters of a prop and those inside them; `types`: what the component declares. */
export function auditSetters(
  prop: Prop,
  report: (issue: string) => void,
  types?: unknown[],
) {
  const visit = (setter: Prop['setter'], path: string) => {
    const list = listOf(setter)
    list.forEach((item, index) => {
      const name = nameOf(item)
      const props = configOf(item)
      if (name === 'CIconSetter') {
        if (index) report(`${path}: CIconSetter is not the first setter`)
        if (!ICONS.includes(props.library))
          report(`${path}: icon library ${props.library}`)
        if (props.component && (!list[1] || nameOf(list[1]) !== 'SlotSetter'))
          report(`${path}: no SlotSetter after the icon`)
      }
      if (name === 'ArraySetter') {
        if (index || !list[1] || nameOf(list[1]) !== 'JsonSetter')
          report(`${path}: ArraySetter is not followed by JsonSetter`)
        if (list.slice(2).some((s) => SCALAR.test(nameOf(s))))
          report(`${path}: ArraySetter on a prop that is no list`)
        visit(props.itemSetter, `${path}[]`)
      }
      const fields: any[] = props.config?.items ?? []
      if (fields.filter((f) => f.isRequired || f.important).length > 4)
        report(`${path}: more than 4 required fields`)
      for (const field of fields) {
        if (!hasTitles(field.title)) report(`${path}.${field.name}: no titles`)
        visit(field.setter, `${path}.${field.name}`)
      }
    })
  }
  visit(prop.setter, prop.name)

  const list = listOf(prop.setter)
  if (
    list[0] &&
    nameOf(list[0]) === 'ArraySetter' &&
    types?.length &&
    !types.includes(Array)
  )
    report(`${prop.name}: ArraySetter on a prop that is no array`)

  const value = prop.defaultValue
  if (value === undefined) return
  if (STATE.test(prop.name)) report(`${prop.name}: default of a state`)
  if (typeof value !== 'string') return
  const options = list.flatMap((s) =>
    (configOf(s).options ?? []).map((o: any) => o.value),
  )
  if (options.includes(value)) return
  if (!list.some((s) => STRING.test(nameOf(s)) && !configOf(s).component))
    report(`${prop.name}: default ${value} of no string`)
  // an identifier (`Function`, `document.body`) or a note (`inherit from color`)
  else if (/^[A-Z]|[a-z]\.[a-z]|\w\s+\w|^auto$/.test(value))
    report(`${prop.name}: default ${value} is no value`)
}
