import { PureComponent } from 'react'
import './style.css'
import { FilterOutlined } from '@ant-design/icons'
import { SearchOutlined } from '@ant-design/icons'
import { Button, Checkbox, Divider, Input, Popover, Space } from 'antd'
import type TreeNode from '../controllers/tree-node'
import type { Tree } from '../controllers/tree'
import { FILTER_OPTIONS, matchTreeNode } from './filter-tree'

export default class Filter extends PureComponent<
  {
    tree: Tree
  },
  {
    keywords: string
    filterOps: string[]
  }
> {
  state = {
    keywords: '',
    filterOps: [],
  }

  handleSearchChange = (val: string) => {
    this.setState(
      {
        keywords: val.trim(),
      },
      this.filterTree,
    )
  }

  handleOptionChange = (val: Array<string | number | boolean>) => {
    this.setState(
      {
        filterOps: val as string[],
      },
      this.filterTree,
    )
  }

  handleCheckAll = () => {
    const { filterOps } = this.state
    const final =
      filterOps.length === FILTER_OPTIONS.length
        ? []
        : FILTER_OPTIONS.map((op) => op.value)

    this.handleOptionChange(final)
  }

  filterTree() {
    const { tree } = this.props
    const { keywords, filterOps } = this.state

    matchTreeNode(tree.root as TreeNode, keywords, filterOps)
  }

  render() {
    const { keywords, filterOps } = this.state
    const indeterminate =
      filterOps.length > 0 && filterOps.length < FILTER_OPTIONS.length
    const checkAll = filterOps.length === FILTER_OPTIONS.length

    return (
      <Space.Compact className="lc-outline-filter" block>
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder={this.props.tree.pluginContext.intl('Filter Node')}
          className="lc-outline-filter-search-input"
          value={keywords}
          onChange={(e) => this.handleSearchChange(e.target.value)}
        />
        <Popover
          placement="bottomRight"
          trigger="hover"
          content={
            <div className="lc-outline-filter-options">
              <Checkbox
                checked={checkAll}
                indeterminate={indeterminate}
                onChange={this.handleCheckAll}
              >
                {this.props.tree.pluginContext.intlNode('Check All')}
              </Checkbox>
              <Divider style={{ margin: '8px 0' }} />
              <Checkbox.Group
                value={filterOps}
                onChange={this.handleOptionChange}
                options={FILTER_OPTIONS.map((op) => ({
                  value: op.value,
                  label: this.props.tree.pluginContext.intlNode(op.label),
                }))}
              />
            </div>
          }
        >
          <Button
            className="lc-outline-filter-icon"
            type={filterOps.length ? 'primary' : 'default'}
            icon={<FilterOutlined />}
          />
        </Popover>
      </Space.Compact>
    )
  }
}
