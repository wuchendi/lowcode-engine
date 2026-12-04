import { SearchOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { Empty, Input, Tabs } from 'antd'
import debounce from 'lodash.debounce'
import React from 'react'
import Category from '../components/Category'
import Component from '../components/Component'
import List from '../components/List'
import ComponentManager from '../store'
import type {
  SnippetMeta,
  SortedGroups,
  StandardComponentMeta,
  Text,
} from '../utils/transform'
import transform, { createI18n, getTextReader } from '../utils/transform'
import '../index.css'

const store = new ComponentManager()

interface ComponentPaneProps {
  pluginContext: IPublicModelPluginContext
  lang?: string
}

interface ComponentPaneState {
  groups: SortedGroups[]
  filter: SortedGroups[]
  keyword: string
}

export default class ComponentPane extends React.Component<
  ComponentPaneProps,
  ComponentPaneState
> {
  static displayName = 'LowcodeComponentPane'

  static defaultProps = {
    lang: 'zh_CN',
  }

  state: ComponentPaneState = {
    groups: [],
    filter: [],
    keyword: '',
  }

  store = store

  t: (input?: Text) => string

  getStrKeywords: (keywords: Text[]) => string

  getKeyToSearch(c: StandardComponentMeta | SnippetMeta) {
    const strTitle = this.t(c.title)
    const strComponentName = this.t((c as SnippetMeta).schema?.componentName)
    const strDescription = 'description' in c ? this.t(c.description) : ''
    const strKeywords =
      'keywords' in c ? this.getStrKeywords(c.keywords || []) : ''
    return `${strTitle}#${strComponentName}#${strDescription}#${strKeywords}`.toLowerCase()
  }

  getFilteredComponents: () => void = debounce(() => {
    const { groups = [], keyword } = this.state
    if (!keyword) {
      this.setState({
        filter: groups,
      })
      return
    }

    const filter = groups.map((group) => ({
      ...group,
      categories: group.categories
        .map((category) => ({
          ...category,
          components: category.components.filter((c) => {
            let keyToSearch = this.getKeyToSearch(c)
            if (c.snippets) {
              c.snippets.map((item) => {
                keyToSearch += `_${this.getKeyToSearch(item)}`
              })
            }
            return keyToSearch.includes(keyword)
          }),
        }))
        .filter((c) => c?.components?.length),
    }))

    this.setState({
      filter,
    })
  }, 200)

  constructor(props) {
    super(props)
    this.t = getTextReader(props.lang)
    this.getStrKeywords = (keywords: Text[]): string => {
      if (typeof keywords === 'string') {
        return keywords
      }
      if (keywords && Array.isArray(keywords) && keywords.length) {
        return keywords.map((keyword) => this.t(keyword)).join('-')
      }
      return ''
    }
  }

  private disposeAssets?: () => void

  componentDidMount() {
    const { material } = this.props.pluginContext
    if (material.getAssets()) this.initComponentList()
    this.disposeAssets = material.onChangeAssets(() => this.initComponentList())
  }

  componentWillUnmount() {
    this.disposeAssets?.()
  }

  /**
   * Initialize the component list
   * TODO: side-effect free, safe to run multiple times
   */
  initComponentList() {
    const rawData = this.props.pluginContext.material.getAssets()

    const meta = transform(rawData, this.t)

    const { groups, snippets } = meta

    this.store.setSnippets(snippets)

    this.setState({
      groups,
      filter: groups,
    })
  }

  registerAdditive = (shell: HTMLDivElement | null) => {
    if (!shell || shell.dataset.registered) {
      return
    }

    function getSnippetId(elem: any) {
      if (!elem) {
        return null
      }
      while (shell !== elem) {
        if (elem.classList.contains('snippet')) {
          return elem.dataset.id
        }
        elem = elem.parentNode
      }
      return null
    }

    const { canvas, project } = this.props.pluginContext
    const _dragon = canvas.dragon
    if (!_dragon) {
      return
    }

    // eslint-disable-next-line
    const click = (e: Event) => {}

    shell.addEventListener('click', click)

    _dragon.from(shell, (e) => {
      const doc = project.getCurrentDocument()
      const id = getSnippetId(e.target)
      if (!doc || !id) {
        return null
      }

      return {
        type: IPublicEnumDragObjectType.NodeData,
        data: this.store.getSnippetById(id) as never,
      }
    })

    shell.dataset.registered = 'true'
  }

  handleSearch = (keyword = '') => {
    this.setState({
      keyword: keyword.toLowerCase(),
    })
    this.getFilteredComponents()
  }

  renderEmptyContent() {
    return (
      <div className="tw:flex tw:flex-auto tw:flex-col tw:items-center tw:justify-center">
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={false} />
        <div className="tw:leading-loose">
          {this.t(
            createI18n(
              '暂无组件，请在物料站点添加',
              'No components, please add materials',
            ),
          )}
        </div>
      </div>
    )
  }

  renderContent() {
    const { filter = [], keyword } = this.state
    const hasContent = filter.filter((item) => {
      return item?.categories?.filter((category) => {
        return category?.components?.length
      }).length
    }).length
    if (!hasContent) {
      return this.renderEmptyContent()
    }
    if (keyword) {
      return (
        <div
          ref={this.registerAdditive}
          className="tw:min-h-0 tw:flex-1 tw:overflow-y-auto tw:overflow-x-hidden"
        >
          {filter.map((group) => {
            const { categories } = group
            {
              return categories.map((category) => {
                const { components } = category
                const cname = this.t(category.name)
                return (
                  <Category key={cname} name={cname}>
                    <List>
                      {components.map((component) => {
                        const { componentName, snippets = [] } = component
                        return snippets
                          .filter(
                            (snippet) =>
                              snippet.id &&
                              this.getKeyToSearch(snippet)
                                .toLowerCase()
                                .includes(keyword),
                          )
                          .map((snippet) => {
                            return (
                              <Component
                                data={
                                  {
                                    title: snippet.title || component.title,
                                    icon: snippet.screenshot || component.icon,
                                    snippets: [snippet],
                                  } as StandardComponentMeta
                                }
                                key={`${this.t(group.name)}_${this.t(componentName)}_${this.t(snippet.title)}`}
                                t={this.t}
                              />
                            )
                          })
                      })}
                    </List>
                  </Category>
                )
              })
            }
          })}
        </div>
      )
    }
    return (
      <Tabs
        className="lowcode-component-tabs tw:flex-1 tw:overflow-hidden"
        size="small"
        items={filter.map((group) => {
          const { categories } = group
          return {
            key: this.t(group.name),
            label: this.t(group.name),
            children: (
              <div ref={this.registerAdditive}>
                {categories.map((category) => {
                  const { components } = category
                  const cname = this.t(category.name)
                  return (
                    <Category key={cname} name={cname}>
                      <List>
                        {components.map((component) => {
                          const { componentName, snippets = [] } = component
                          return snippets
                            .filter((snippet) => snippet.id)
                            .map((snippet) => {
                              return (
                                <Component
                                  data={
                                    {
                                      title: snippet.title || component.title,
                                      icon:
                                        snippet.screenshot || component.icon,
                                      snippets: [snippet],
                                    } as StandardComponentMeta
                                  }
                                  t={this.t}
                                  key={`${this.t(group.name)}_${this.t(componentName)}_${this.t(snippet.title)}`}
                                />
                              )
                            })
                        })}
                      </List>
                    </Category>
                  )
                })}
              </div>
            ),
          }
        })}
      />
    )
  }

  render() {
    return (
      <div className="lowcode-component-panel tw:flex tw:h-full tw:flex-col tw:border-t tw:border-transparent">
        <div className="tw:mx-4 tw:my-3 tw:shrink-0">
          <Input
            placeholder={this.t(createI18n('搜索组件', 'Search components'))}
            prefix={<SearchOutlined />}
            allowClear
            autoFocus
            onChange={(e) => this.handleSearch(e.target.value)}
          />
        </div>
        {this.renderContent()}
      </div>
    )
  }
}
