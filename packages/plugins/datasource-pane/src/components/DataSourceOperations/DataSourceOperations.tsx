import { DownOutlined } from '@ant-design/icons'
import type { InterpretDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-protocol'
import { Button, Dropdown } from 'antd'
import _isArray from 'lodash/isArray'
import React, { PureComponent } from 'react'
import { intl } from '../../locale'
import type { DataSourcePaneImportPlugin, DataSourceType } from '../../types'
import { DataSourcePanelMode } from '../../types'
import { generateClassName } from '../../utils/misc'

// function deriveTypeFromValue(val: any) {
//   if (_isBoolean(val)) return 'bool';
//   if (_isNumber(val)) return 'number';
//   if (_isPlainObject(val)) return 'obj';
//   return 'string';
// }

export interface DataSourceOperationsProps {
  importPlugins?: DataSourcePaneImportPlugin[]
  dataSourceTypes: DataSourceType[]
  dataSource: DataSourceConfig[]
  onCreate?: (dataSourceType: string) => void
  onImport?: (importPluginName: string) => void
  onStartSort?: () => void
  onFinishSort?: () => void
  onCancelSort?: () => void
  onStartExport?: () => void
  onFinishExport?: () => void
  onCancelExport?: () => void
  selectedList: string[]
  mode: DataSourcePanelMode
  empty: boolean
}

export class DataSourceOperations extends PureComponent<DataSourceOperationsProps> {
  handleDataSourceFormBtnClick = (dataSourceType: string) => {
    this.props.onCreate?.(dataSourceType)
  }

  handleDataSourceFormMenuBtnClick = (dataSourceType: string) => {
    this.props.onCreate?.(dataSourceType)
  }

  handleImportDataSourceMenuBtnClick = (importPluginName: string) => {
    // TODO: what is this
    // @ts-expect-error
    this.props.onImport?.({
      name: importPluginName,
    } as unknown as DataSourceConfig)
  }

  renderOperatons = () => {
    const { importPlugins, dataSourceTypes, mode, selectedList, empty } =
      this.props

    if (mode === DataSourcePanelMode.SORTING) {
      return [
        <Button key="finish-sort" onClick={this.props.onFinishSort}>
          {intl('Done')}
        </Button>,
        <Button type="text" key="cancel-sort" onClick={this.props.onCancelSort}>
          {intl('Cancel')}
        </Button>,
      ]
    }
    if (mode === DataSourcePanelMode.EXPORTING) {
      return [
        <Button
          disabled={selectedList.length === 0}
          key="do-export"
          onClick={this.props.onFinishExport}
        >
          {intl('ExportCount', { count: selectedList.length })}
        </Button>,
        <Button
          type="text"
          key="finish-export"
          onClick={this.props.onCancelExport}
        >
          {intl('Cancel')}
        </Button>,
      ]
    }

    return [
      _isArray(dataSourceTypes) && dataSourceTypes.length > 0 ? (
        <Dropdown
          key="create"
          menu={{
            items: dataSourceTypes.map((type) => ({
              key: type.type,
              label: type.type,
            })),
            onClick: ({ key }) => this.handleDataSourceFormMenuBtnClick(key),
          }}
        >
          <Button type="primary">
            {intl('New')} <DownOutlined />
          </Button>
        </Dropdown>
      ) : _isArray(dataSourceTypes) && dataSourceTypes.length === 1 ? (
        <Button
          key="create"
          type="primary"
          onClick={this.handleDataSourceFormBtnClick.bind(
            this,
            dataSourceTypes[0].type,
          )}
        >
          {intl('New')}
        </Button>
      ) : null,
      !empty ? (
        <Button key="sort" onClick={this.props.onStartSort}>
          {intl('Sort')}
        </Button>
      ) : null,
      _isArray(importPlugins) && importPlugins.length > 1 ? (
        <Dropdown
          key="import"
          menu={{
            items: importPlugins.map((plugin) => ({
              key: plugin.name,
              label: plugin.name,
            })),
            onClick: ({ key }) => this.handleImportDataSourceMenuBtnClick(key),
          }}
        >
          <Button>
            {intl('Import')} <DownOutlined />
          </Button>
        </Dropdown>
      ) : _isArray(importPlugins) && importPlugins.length === 1 ? (
        <Button
          key="import"
          onClick={this.handleImportDataSourceMenuBtnClick.bind(
            this,
            importPlugins[0].name,
          )}
        >
          {intl('Import')}
        </Button>
      ) : null,
      !empty ? (
        <Button key="export" onClick={this.props.onStartExport}>
          {intl('Export')}
        </Button>
      ) : null,
    ]
  }

  render() {
    return (
      <div className={generateClassName('operations')}>
        {this.renderOperatons()}
      </div>
    )
  }
}
