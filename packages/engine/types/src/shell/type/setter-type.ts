import type { CustomView, SetterConfig } from './'

// if *string* passed must be a registered Setter Name, future support blockSchema

// eslint-disable-next-line max-len
export type SetterType = SetterConfig | SetterConfig[] | string | CustomView
