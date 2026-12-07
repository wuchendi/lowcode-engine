import { Input, Select, Space } from 'antd'
import React, { PureComponent } from 'react'
import { intl } from '../../locale'
import type { DataSourceType } from '../../types'
import { generateClassName } from '../../utils/misc'

export interface DataSourceFilterProps {
  dataSourceTypes: DataSourceType[]
  onFilter?: (keyword: string, dataSourceType: string) => void
}

export interface DataSourceFilterState {
  selectedDataSourceType: string
  keyword: string
}

export class DataSourceFilter extends PureComponent<
  DataSourceFilterProps,
  DataSourceFilterState
> {
  state = {
    selectedDataSourceType: '',
    keyword: '',
  }

  private filter = () => {
    const { keyword, selectedDataSourceType } = this.state
    this.props.onFilter?.(keyword, selectedDataSourceType)
  }

  handleTypeChange = (selectedDataSourceType: string) => {
    this.setState({ selectedDataSourceType }, this.filter)
  }

  handleSearch = (keyword: string) => {
    this.setState({ keyword }, this.filter)
  }

  render() {
    const { dataSourceTypes } = this.props
    const { selectedDataSourceType } = this.state

    return (
      <Space.Compact block className={generateClassName('filters')}>
        <Select
          className={generateClassName('filters-type')}
          value={selectedDataSourceType}
          onChange={this.handleTypeChange}
          options={[{ label: intl('All'), value: '' }].concat(
            dataSourceTypes.map((type) => ({
              label: type?.type,
              value: type?.type,
            })),
          )}
        />
        <Input.Search
          allowClear
          placeholder={intl('PleaseEnter')}
          onSearch={this.handleSearch}
        />
      </Space.Compact>
    )
  }
}
