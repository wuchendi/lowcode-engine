import type { CustomView, SetterConfig } from './'

// if *string* passed must be a registered Setter Name, future support blockSchema

export type SetterType = SetterConfig | SetterConfig[] | string | CustomView
