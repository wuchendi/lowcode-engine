import { common } from '@cdlab996/lowcode-engine'
import React from 'react'

interface I18nString {
  type: 'i18n'
  [key: string]: string
}

export type Text = string | I18nString

export interface SortMeta {
  category?: Text
  group?: Text
  hidden?: boolean
  priority?: number
}

export interface SnippetMeta {
  id?: string
  componentName: string
  title: Text
  screenshot?: string | React.ReactNode
  schema: any
}

export interface StandardComponentMeta extends SortMeta {
  componentName: Text
  icon: string | React.ReactNode
  title: Text
  description: Text
  category?: Text
  keywords?: Text[]
  sort?: SortMeta
  snippets?: SnippetMeta[]
}

export interface SortedGroups {
  priority?: number
  categories: Array<{
    name: Text
    priority: number
    components: StandardComponentMeta[]
  }>
  name: Text
}

export interface IgnoreComponents {
  [key: string]: string[]
}

export default function transform(raw: any) {
  let groupList: Text[] = []
  let categoryList: Text[] = []
  let ignoreComponents: IgnoreComponents = {}
  let componentList: StandardComponentMeta[] = []

  if (raw?.groupList?.length) {
    groupList = raw.groupList
  } else {
    groupList = [i18n('组件', 'Components')]
  }
  if (raw?.ignoreComponents) {
    ignoreComponents = raw.ignoreComponents
  }

  const snippets: SnippetMeta[] = []
  const groups: SortedGroups[] = []
  // If assets has a sort property, it follows the new protocol spec
  if (raw?.sort?.groupList && raw?.sort?.categoryList) {
    const map = {} as any
    groupList = raw.sort.groupList
    categoryList = raw.sort.categoryList
    // Sort entries may be distinct i18n objects: compare resolved texts
    const groupTexts = groupList.map(t)
    const categoryTexts = categoryList.map(t)
    componentList = raw.components
      ?.filter((component) => {
        const ignore =
          component?.hidden ||
          !component?.snippets?.length ||
          (ignoreComponents[component?.npm?.package] || {})[
            component.componentName
          ]
        return !ignore
      })
      .map((component: StandardComponentMeta) => {
        component.snippets?.forEach((snippet, index) => {
          snippet.id = `${component.componentName}_${index}`
          snippets.push(snippet)
        })
        const {
          group = i18n('默认分组', 'DefaultGroup'),
          category,
          priority: componentPriority = 0,
        } = component
        component.group = group
        component.priority = componentPriority
        const indexOfCategory =
          category === undefined ? -1 : categoryTexts.indexOf(t(category))
        const categoryPriority =
          indexOfCategory === -1 ? -1 : categoryList.length - indexOfCategory
        if (!map[t(group)]) {
          const groupIndex = groupTexts.indexOf(t(group))
          const groupPriority =
            groupIndex === -1 ? -1 : groupList.length - groupIndex
          const obj = {
            name: group,
            content: {},
            categories: [],
            priority: groupPriority,
          }

          map[t(group)] = obj
          groups.push(obj)
        }
        const currentGroup = map[t(group)]
        if (!currentGroup.content[t(category)]) {
          const cateObj = {
            components: [],
            name: category,
            priority: categoryPriority,
          }
          currentGroup.content[t(category)] = cateObj
          currentGroup.categories.push(cateObj)
        }
        const currentCategory = currentGroup.content[t(category)]

        currentCategory.components.push(component)
        return component
      })
  }
  groups.sort((a, b) => {
    return (b.priority ?? 0) - (a.priority ?? 0)
  })
  groups.forEach((group) => {
    if (!group.categories || !group.categories.length) {
      return
    }
    group.categories.sort((a, b) => {
      return b.priority - a.priority
    })
    group.categories = group.categories.map((category) => {
      category?.components?.sort((a, b) => {
        return (b.priority || 0) - (a.priority || 0)
      })
      return category
    })
  })

  return {
    groupList,
    componentList,
    groups,
    snippets,
  }
}

/** `input` in the current designer language. */
export function t(input?: Text): string {
  const text = common.utils.intl(input as never)
  return typeof text === 'string' ? text : ''
}

/** A text of the pane itself. */
export function i18n(zh: string, en: string): Text {
  return { type: 'i18n', 'zh-CN': zh, 'en-US': en }
}
