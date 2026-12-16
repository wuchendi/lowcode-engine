import type { SettingField } from '../model'

export type DynamicProps = (target: SettingField) => Record<string, unknown>
