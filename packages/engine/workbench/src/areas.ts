export interface AreaDefinition {
  /** What the area makes of a config */
  kind: 'widget' | 'panel' | 'stage'
  /** One item at a time; the area is hidden while none is open */
  exclusive?: boolean
  /** The first item opens on its own */
  openFirst?: boolean
  /** Other names a config can give */
  aliases?: string[]
}

const define = <T extends Record<string, AreaDefinition>>(areas: T) => areas

/** The areas of the workbench */
export const AREAS = define({
  topArea: { kind: 'widget', aliases: ['top'] },
  subTopArea: { kind: 'widget' },
  toolbar: { kind: 'widget' },
  leftArea: { kind: 'widget', aliases: ['left'] },
  leftFloatArea: { kind: 'panel', exclusive: true },
  leftFixedArea: { kind: 'panel', exclusive: true },
  mainArea: {
    kind: 'widget',
    exclusive: true,
    openFirst: true,
    aliases: ['main', 'center', 'centerArea'],
  },
  bottomArea: { kind: 'panel', exclusive: true, aliases: ['bottom'] },
  rightArea: { kind: 'panel', openFirst: true, aliases: ['right'] },
  stages: { kind: 'stage' },
})

export type AreaName = keyof typeof AREAS

/** The area a config means by `name`, an area or one of its aliases. */
export function findAreaName(name: string | undefined): AreaName | undefined {
  return (Object.keys(AREAS) as AreaName[]).find((key) => {
    const { aliases }: AreaDefinition = AREAS[key]
    return key === name || aliases?.includes(name!)
  })
}

/** The area of a config that names none, by its type. */
export function defaultAreaName(type: string): AreaName {
  if (type === 'Panel') return 'leftFloatArea'
  return type === 'Widget' ? 'mainArea' : 'leftArea'
}
