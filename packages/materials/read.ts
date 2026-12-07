type Metas = Record<
  string,
  { default: { componentName: string; configure?: unknown } }
>

/** What the tests read of the metas of a material, by component. */
export function readMetas(metas: Metas) {
  const configure = (name: string) => {
    const meta = Object.values(metas).find(
      ({ default: meta }) => meta.componentName === name,
    )?.default
    if (!meta) throw new Error(`No meta of ${name}`)
    return meta.configure as {
      props: { name: string; defaultValue?: unknown }[]
      supports: { events: { name: string }[] }
      component: { isContainer?: boolean }
    }
  }
  return {
    props: (name: string) => configure(name).props.map((prop) => prop.name),
    defaultOf: (name: string, prop: string) =>
      configure(name).props.find((p) => p.name === prop)?.defaultValue,
    events: (name: string) =>
      configure(name).supports.events.map((event) => event.name),
    /** The components among them that take no children. */
    notContainers: (...names: string[]) =>
      names.filter((name) => !configure(name).component.isContainer),
  }
}
