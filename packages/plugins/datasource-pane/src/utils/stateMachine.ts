import type { InterpretDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-protocol'
import _uniqueId from 'lodash/uniqueId'
import { assign, createActor, createMachine } from 'xstate'
import { intl } from '../locale'
import type { DataSourceType } from '../types'

export interface DataSourcePaneStateContext {
  dataSourceList: DataSourceConfig[]
  dataSourceListFilter: {
    type?: DataSourceType | ''
    keyword: string
    renderKey: number
  }
  detail: {
    visible: boolean
    title?: string
    target?: string
    ok?: boolean
    okText?: string
    cancelText?: string
    data?: any
  }
  sort: {
    dataSourceList: DataSourceConfig[]
  }
  export: {
    selectedDataSourceIdList: string[]
  }
}
/** Data the events carry, depending on their type. */
export interface DataSourcePaneEventData {
  payload?: any
  dataSourceId?: string
  dataSourceType?: any
  dataSourceTypes?: any[]
  pluginName?: string
}

export type DataSourcePaneStateEvent =
  | {
      type: 'EXPORT.toggleSelect'
      dataSourceId: string
    }
  | {
      type: 'START_EDIT' | 'START_VIEW' | 'START_DUPLICATE'
      dataSourceId: string
      dataSourceTypes: DataSourceType[]
    }
  | (DataSourcePaneEventData & {
      type:
        | 'FINISH_IMPORT'
        | 'SHOW_EXPORT_DETAIL'
        | 'SHOW_IMPORT_DETAIL'
        | 'START_EXPORT'
        | 'START_SORT'
        | 'START_CREATE'
        | 'DETAIL_CANCEL'
        | 'FILTER_CHANGE'
        | 'FINISH_SORT'
        | 'SORT_UPDATE'
        | 'FINISH_EXPORT'
        | 'FINISH_CREATE'
        | 'FINISH_EDIT'
        | 'UPDATE_DS'
        | 'REMOVE'
        | 'SAVE_SORT'
        | 'CANCEL_SORT'
    })

export const createStateMachine = (dataSourceList: DataSourceConfig[] = []) =>
  createMachine({
    types: {} as {
      context: DataSourcePaneStateContext
      events: DataSourcePaneStateEvent
    },
    id: 'dataSourcePane',
    initial: 'idle',
    states: {
      idle: {
        on: {
          UPDATE_DS: {
            actions: assign({
              dataSourceList: ({ context, event }) => {
                return event.payload
              },
            }),
          },
        },
      },
      sort: {
        on: {
          CANCEL_SORT: 'idle',
          SAVE_SORT: {
            actions: assign({
              sort: ({ context, event }) => {
                return {
                  dataSourceList: event.payload,
                }
              },
            }),
          },
          FINISH_SORT: {
            target: 'idle',
            actions: assign({
              dataSourceList: ({ context, event }) => {
                return context.sort.dataSourceList
              },
            }),
          },
        },
      },
      exit: {
        type: 'final',
      },
      export: {
        on: {
          FINISH_EXPORT: {
            target: 'idle',
            actions: assign({
              export: ({ context, event }) => ({
                selectedDataSourceIdList: [],
              }),
            }),
          },
          'EXPORT.toggleSelect': {
            actions: assign({
              export: ({ context, event }) => {
                const { selectedDataSourceIdList } = context.export
                const index = selectedDataSourceIdList.indexOf(
                  event.dataSourceId,
                )
                if (index !== -1) {
                  return {
                    selectedDataSourceIdList: selectedDataSourceIdList
                      .slice(0, index)
                      .concat(selectedDataSourceIdList.slice(index + 1)),
                  }
                }
                return {
                  selectedDataSourceIdList:
                    context.export.selectedDataSourceIdList.concat(
                      event.dataSourceId,
                    ),
                }
              },
            }),
          },
          SHOW_EXPORT_DETAIL: {
            target: 'detail.export',
            actions: assign({
              detail: ({ context, event }) => {
                return {
                  visible: true,
                  title: intl('Export'),
                  // okText: 'Create',
                  target: 'export',
                  data: event.payload,
                }
              },
            }),
          },
        },
      },
      detail: {
        initial: 'idle',
        on: {
          DETAIL_CANCEL: {
            target: 'idle',
            actions: assign({
              detail: {
                visible: false,
              },
            }),
          },
        },
        states: {
          idle: {},
          view: {},
          import: {
            on: {
              FINISH_IMPORT: {
                target: 'idle',
                actions: assign({
                  dataSourceList: ({ context, event }) => {
                    // A plain concat would produce duplicates
                    const filterDataSourceList = context.dataSourceList.filter(
                      (item) => {
                        return !event.payload.find(
                          (dataSource: DataSourceConfig) =>
                            dataSource.id === item.id,
                        )
                      },
                    )

                    return filterDataSourceList.concat(event.payload)
                  },
                  detail: {
                    visible: false,
                  },
                }),
              },
            },
          },
          export: {},
          create: {
            on: {
              /* FINISH_CREATE: {
                            target: 'idle',
                            actions: assign({
                                dataSourceList: ({ context, event }) => {
                                    return context.dataSourceList.concat(event.payload);
                                },
                                detail: {
                                    visible: false
                                }
                            })
                        }, */
            },
          },
          edit: {
            on: {
              /* FINISH_EDIT: {
                            type: 'idle',
                            actions: assign({
                                dataSourceList: ({ context, event }) => {
                                    const nextDataSourceList = [...context.dataSourceList];
                                    const id = context.detail.data.dataSourceId;
                                    const dataSourceUpdateIndex = _findIndex(nextDataSourceList, (dataSource) => dataSource.id === id);
                                    nextDataSourceList[dataSourceUpdateIndex] = event.payload;
                                    return nextDataSourceList;
                                },
                                detail: {
                                    visible: false
                                }
                            })
                        }, */
            },
          },
        },
      },
    },
    context: {
      dataSourceList,
      dataSourceListFilter: {
        type: '',
        keyword: '',
        renderKey: 1,
      },
      detail: {
        visible: false,
        target: 'idle',
      },
      sort: {
        dataSourceList: [],
      },
      export: {
        selectedDataSourceIdList: [],
      },
    },
    on: {
      FINISH_CREATE: {
        target: '.idle',
        actions: assign({
          dataSourceList: ({ context, event }) => {
            return context.dataSourceList.concat(event.payload)
          },
          detail: {
            visible: false,
          },
        }),
      },
      FINISH_EDIT: {
        target: '.idle',
        actions: assign({
          dataSourceList: ({ context, event }) => {
            const dataSourceList = context.dataSourceList as DataSourceConfig[]

            const { id } = context.detail.data.dataSource
            const dataSourceUpdateIndex = dataSourceList.findIndex(
              (dataSource) => {
                return dataSource.id === id
              },
            )
            dataSourceList[dataSourceUpdateIndex] = event.payload
            return dataSourceList
          },
          detail: {
            visible: false,
          },
        }),
      },

      START_EXPORT: '.export',
      START_SORT: {
        target: '.sort',
        actions: assign({
          dataSourceListFilter: ({ context, event }) => {
            return {
              keyword: '',
              type: '',
              renderKey: context.dataSourceListFilter.renderKey + 1,
            }
          },
        }),
      },
      REMOVE: {
        actions: assign({
          dataSourceList: ({ context, event }) => {
            return context.dataSourceList.filter(
              (item) => item.id !== event.dataSourceId,
            )
          },
        }),
      },
      START_CREATE: {
        target: '.detail.create',
        actions: assign({
          detail: ({ context, event }) => ({
            visible: true,
            title: intl('CreateDataSource', {
              type: event.dataSourceType.type,
            }),
            okText: intl('Create'),
            // target: 'FINISH_CREATE',
            data: {
              dataSourceType: event.dataSourceType,
            },
          }),
        }),
      },
      START_EDIT: {
        target: '.detail.edit',
        actions: assign({
          detail: ({ context, event }) => {
            const dataSource = context.dataSourceList.find(
              (item) => item.id === event.dataSourceId,
            )
            const dataSourceType = event.dataSourceTypes.find(
              (i) => i.type === dataSource?.type,
            )
            return {
              visible: true,
              title: intl('EditDataSource', { type: dataSourceType?.type }),
              data: {
                dataSource,
                dataSourceType,
              },
            }
          },
        }),
      },
      START_VIEW: {
        target: '.detail.view',
        actions: assign({
          detail: ({ context, event }) => {
            const dataSource = context.dataSourceList.find(
              (item) => item.id === event.dataSourceId,
            )
            return {
              visible: true,
              title: intl('ViewDataSource'),
              ok: false,
              cancelText: intl('Close'),
              data: {
                dataSource,
                dataSourceType: event.dataSourceTypes.find(
                  (i) => i.type === dataSource?.type,
                ),
              },
            }
          },
        }),
      },
      START_DUPLICATE: {
        target: '.detail.create',
        actions: assign({
          detail: ({ context, event }) => {
            const dataSource = context.dataSourceList.find(
              (item) => item.id === event.dataSourceId,
            )
            return {
              visible: true,
              title: intl('DuplicateDataSource'),
              data: {
                dataSource: {
                  ...dataSource,
                  id: _uniqueId(`${event.dataSourceId}_`),
                },
                dataSourceType: event.dataSourceTypes.find(
                  (i) => i.type === dataSource?.type,
                ),
              },
            }
          },
        }),
      },
      FILTER_CHANGE: {
        actions: assign({
          dataSourceListFilter: ({ context, event }) => {
            return {
              ...context.dataSourceListFilter,
              ...event.payload,
            }
          },
        }),
      },
      SHOW_IMPORT_DETAIL: {
        target: '.detail.import',
        actions: assign({
          detail: ({ context, event }) => {
            return {
              visible: true,
              title: intl('Import'),
              data: {
                pluginName: event.pluginName,
              },
            }
          },
        }),
      },
    },
  })

/** The running pane state: `send`, `subscribe`, `getSnapshot`. */
export const createStateService = () => createActor(createStateMachine())

/** The first state of a pane, before its service runs. */
export const initialPaneState = (dataSourceList?: DataSourceConfig[]) =>
  createActor(createStateMachine(dataSourceList)).getSnapshot()
