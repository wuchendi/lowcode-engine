import {
  CloseOutlined,
  ExpandOutlined,
  MinusOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext } from '@cdlab996/lowcode-engine'
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { IEditorInstance } from '@cdlab996/lowcode-plugin-base-monaco-editor/helper'
import type {
  IPublicModelSettingField,
  IPublicTypeProjectSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { isJSExpression } from '@cdlab996/lowcode-utils'
import type { TreeProps } from 'antd'
import {
  Button,
  Card,
  Flex,
  Input,
  Menu,
  Modal,
  Space,
  Tree,
  Typography,
} from 'antd'
import React, { Component } from 'react'
import { intl } from '../../locale'
import { currentRoot, rootMethods, rootState } from '../../utils'
import './index.css'

const defaultEditorProps = {
  width: '100%',
  height: '200px',
}

const defaultEditorOption = {
  options: {
    readOnly: false,
    automaticLayout: true,
    folding: false, // Code folding disabled
    lineNumbers: 'off',
    wordWrap: 'on',
    formatOnPaste: true,
    fontSize: 12,
    tabSize: 2,
    scrollBeyondLastLine: false,
    fixedOverflowWidgets: false,
    snippetSuggestions: 'top',
    minimap: {
      enabled: false,
    },
    scrollbar: {
      vertical: 'auto',
      horizontal: 'auto',
      verticalScrollbarSize: 0,
    },
  },
}

interface VariableTreeNode {
  label: string
  key: string
  children?: VariableTreeNode[]
}

/** A category of the variable list. */
interface VariableGroup {
  name: string
  childrens?: VariableTreeNode[]
  /** Scope key of the variables of an extra category (`this.<key>.<path>`). */
  key?: string
  getChildren?: () => VariableTreeNode[] | undefined
}

/** `props` of the dialog's skeleton config. */
interface VariableBindDialogOptions {
  /** Extra categories of the variable list. */
  extraDataMap?: Record<string, VariableGroup>
  getSchema?: () => IPublicTypeProjectSchema
  /** Maximum length of a bound expression; 0 for no limit. */
  maxTextSize?: number
}

interface VariableBindDialogProps {
  config: { props?: VariableBindDialogOptions }
  autoSave?: boolean
}

interface VariableBindDialogState {
  visiable: boolean
  isOverFlowMaxSize: boolean
  helpText: string
  jsCode: string
  searchValue: string
  variableListMap: Record<string, VariableGroup>
  selParentVariable: string | null
  childrenVariableList: VariableTreeNode[]
  field: IPublicModelSettingField | null
  minimize: boolean
  autoExpandParent: boolean
  expandedKeys: string[]
  maxTextSize: number
}

type CodeEditor = Extract<IEditorInstance, { executeEdits: unknown }>

export default class VariableBindDialog extends Component<
  VariableBindDialogProps,
  VariableBindDialogState
> {
  static contextType = EngineContext

  declare context: Engine

  state: VariableBindDialogState = {
    visiable: false,
    isOverFlowMaxSize: false,
    helpText: intl('VariableHelp').replace(/\n/g, '<br>'),
    jsCode: '',
    searchValue: '',
    variableListMap: {}, // Variable list
    selParentVariable: null, // Selected parent variable
    childrenVariableList: [], // Child variable list
    field: null, // Editor global variable
    minimize: false, // Whether minimized
    autoExpandParent: true,
    expandedKeys: [],
    maxTextSize: 0, // Max characters of the bound variable
  }

  private monocoEditor: CodeEditor | null = null

  private off?: () => void

  private matchedKeys: string[] | null = null

  get extraDataMap() {
    return this.props.config.props?.extraDataMap
  }

  componentDidMount() {
    this.off = this.context.event.on(
      'common:variableBindDialog.openDialog',
      ({ field }: { field: IPublicModelSettingField }) => {
        this.setState({ field }, () => {
          this.initCode()
          this.openDialog()
        })
      },
    )
  }

  componentWillUnmount() {
    this.off?.()
  }

  /** The root being edited; `getSchema` of the config can replace it. */
  rootSchema = (): IPublicTypeRootSchema | undefined => {
    const custom = this.props.config?.props?.getSchema?.()
    return custom
      ? custom.componentsTree[0]
      : currentRoot(this.context.project as never)
  }

  initCode = () => {
    const fieldValue = this.state.field?.getValue()
    const jsCode = isJSExpression(fieldValue) ? (fieldValue.value ?? '') : ''

    const { maxTextSize } = this.props.config?.props || {}

    this.setState({
      jsCode,
      searchValue: '',
      variableListMap: {}, // Variable list
      selParentVariable: null, // Selected parent variable
      childrenVariableList: [], // Child variable list
      minimize: false, // Whether minimized
      isOverFlowMaxSize: false,
      // Configured max text length; 0 (default) means unlimited
      maxTextSize: maxTextSize ? maxTextSize : 0,
    })
  }

  /**
   * Get the methods data source
   * @param  {String}
   * @return {Array}
   */
  getMethods(): VariableTreeNode[] {
    return rootMethods(this.rootSchema()).map((key) => ({
      label: key,
      key,
    }))
  }

  /**
   * Get the AutoComplete data source
   * @param  {String}
   * @return {Array}
   */
  getVarableList(): VariableTreeNode[] {
    const stateMap = rootState(this.rootSchema())
    const dataSourceMap: Record<string, unknown> = {}

    for (const key in stateMap) {
      if (Object.prototype.hasOwnProperty.call(stateMap, key) && key) {
        let valueString: unknown = stateMap[key]
        let value: unknown

        try {
          valueString = JSON.stringify(valueString)
          value = JSON.parse(valueString as string)
        } catch (e) {
          // console.error(`Error evaluating valueString: ${e}`);
          value = valueString
        }

        // Every variable is listed, also the ones without a literal value
        // (e.g. computed refs returned by setup())
        if (value !== undefined) {
          dataSourceMap[key] = value
        }
      }
    }
    const treeList: VariableTreeNode[] = []
    this.walkNode(dataSourceMap, treeList, '')
    return treeList
  }

  /**
   * Find the node path by child node id
   * @param tree
   * @param func
   * @param field
   * @param path
   * @returns
   */
  treeFindPath(
    tree: VariableTreeNode[] | undefined,
    func: (node: VariableTreeNode) => boolean,
    field: keyof VariableTreeNode,
    path: unknown[] = [],
  ): unknown[] {
    if (!tree) return []
    for (const data of tree) {
      path.push(data[field])
      if (func(data)) return path
      if (data.children) {
        const findChildren = this.treeFindPath(data.children, func, field, path)
        if (findChildren.length) return findChildren
      }
      path.pop()
    }
    return []
  }

  /**
   * Traverse the nodes
   * @param dataSourceMap
   * @param treeList
   * @param parentKey key (path) of the parent node
   */
  walkNode(
    dataSourceMap: object,
    treeList: VariableTreeNode[],
    parentKey: string,
  ) {
    for (const [label, value] of Object.entries(dataSourceMap)) {
      const key = parentKey ? `${parentKey}.${label}` : label
      const treeData: VariableTreeNode = { label, key }
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        treeData.children = []
        this.walkNode(value, treeData.children, key)
      }
      treeList.push(treeData)
    }
  }

  /**
   * Get the data from the data source pane
   * @param  {String}
   * @return {Array}
   */
  getDataSource(): VariableTreeNode[] {
    const stateMap = this.rootSchema()?.dataSource
    const list = stateMap?.list || []
    const dataSource: VariableTreeNode[] = []

    for (const item of list) {
      if (item && item.id) {
        // dataSource.push(`this.state.${item.id}`);
        dataSource.push({
          label: `${item.id}`,
          key: item.id,
        })
      }
    }

    return dataSource
  }

  openDialog = () => {
    this.setState(
      {
        visiable: true,
      },
      () => {
        const methods = this.getMethods()
        const stateVaroableList = this.getVarableList()
        const dataSource = this.getDataSource()

        this.setState({
          variableListMap: {
            stateVaroableList: {
              name: intl('StateProps'),
              childrens: stateVaroableList,
            },
            methods: {
              name: intl('CustomMethods'),
              childrens: methods,
            },
            dataSource: {
              name: intl('DataSources'),
              childrens: dataSource,
            },
            ...this.extraDataMap,
          },
        })
      },
    )
  }

  closeDialog = () => {
    this.setState({
      visiable: false,
      minimize: false,
    })
  }

  onSelectItem = (value: string) => {
    const editor = this.monocoEditor
    const position = editor?.getPosition()
    if (!editor || !position) return
    const { lineNumber, column } = position
    editor.executeEdits('insert-code', [
      {
        range: {
          startLineNumber: lineNumber,
          startColumn: column,
          endLineNumber: lineNumber,
          endColumn: column,
        },
        text: value,
      },
    ])
  }

  updateCode = (newCode: string) => {
    let isOverFlowMaxSize = false
    if (this.state.maxTextSize) {
      isOverFlowMaxSize = newCode?.length > this.state.maxTextSize
    }
    this.setState(
      {
        jsCode: newCode,
        isOverFlowMaxSize,
      },
      this.autoSave,
    )
  }

  autoSave = () => {
    const { autoSave } = this.props
    if (autoSave) {
      this.save()
    }
  }

  editorDidMount = (editor: IEditorInstance) => {
    if ('executeEdits' in editor) this.monocoEditor = editor
  }

  /** Binds the expression to the field. */
  save = () => {
    const { field, jsCode } = this.state
    if (!field) return
    const fieldValue = field.getValue()
    field.setValue({
      type: 'JSExpression',
      value: jsCode,
      mock: isJSExpression(fieldValue) ? fieldValue.mock : fieldValue,
    })
  }

  onOk = () => {
    this.save()
    this.closeDialog()
  }

  removeTheBinding = () => {
    const { field } = this.state
    if (!field) return
    const fieldValue = field.getValue()
    if (isJSExpression(fieldValue)) field.setValue(fieldValue.mock)
    this.closeDialog()
  }

  renderBottom = () => {
    const { jsCode } = this.state
    return (
      <Flex justify="space-between">
        <div>
          {jsCode && jsCode.length > 0 && (
            <Button danger onClick={this.removeTheBinding}>
              {intl('RemoveBinding')}
            </Button>
          )}
        </div>
        <Space>
          <Button onClick={this.closeDialog}>{intl('Cancel')}</Button>
          <Button
            type="primary"
            onClick={this.onOk}
            disabled={this.isBtnDisable()}
          >
            {intl('Ok')}
          </Button>
        </Space>
      </Flex>
    )
  }

  handleExpand = (keys: string[]) => {
    this.setState({
      expandedKeys: keys,
      autoExpandParent: false,
    })
  }

  onVariableSearchChange = (input: string | number) => {
    let value = String(input)
    this.setState({
      searchValue: value,
    })

    const { variableListMap, selParentVariable } = this.state
    const selectedVariable =
      selParentVariable === null
        ? undefined
        : variableListMap[selParentVariable]
    if (!selectedVariable) {
      return
    }
    value = value.trim()
    if (!value) {
      this.matchedKeys = null
      return
    }

    const matchedKeys: string[] = []
    const loop = (data: VariableTreeNode[] = []) =>
      data.forEach((item) => {
        if (item.label.indexOf(value) > -1) {
          matchedKeys.push(item.key)
        }
        if (item.children && item.children.length) {
          loop(item.children)
        }
      })
    loop(selectedVariable.childrens)
    this.setState({
      expandedKeys: [...matchedKeys],
      autoExpandParent: true,
    })
    this.matchedKeys = matchedKeys
  }

  onVariableItemClick = (key: string) => {
    const { variableListMap } = this.state

    let childrenVariableList: VariableTreeNode[] | undefined
    if (this.extraDataMap?.[key] && this.extraDataMap[key]?.getChildren?.()) {
      childrenVariableList = this.extraDataMap[key].getChildren()
    } else {
      childrenVariableList = variableListMap[key].childrens
    }

    this.setState({
      selParentVariable: key,
      childrenVariableList: childrenVariableList ?? [],
      // matchedKeys
    })
  }

  minimizeClick = (state: boolean) => {
    this.setState({
      minimize: state,
      visiable: !state,
    })
  }

  onSelectTreeNode = (selectedKeys: string[]) => {
    const { selParentVariable, childrenVariableList } = this.state

    const key = selectedKeys[0]
    if (key === undefined) return
    let selectLabel: string | undefined
    if (selParentVariable == 'stateVaroableList') {
      const pathList = this.treeFindPath(
        childrenVariableList,
        (data) => data.key === key,
        'label',
      )
      // selectLabel = `this.state.${pathList.join('.')}`;
      /**
       * NOTE: for Vue compatibility, use this.xxx instead of this.state.xxx
       * Accessing this.state.xxx in Vue causes a syntax error
       */
      selectLabel = `this.${pathList.join('.')}`
    } else if (selParentVariable == 'methods') {
      selectLabel = `this.${key}()`
    } else if (selParentVariable == 'dataSource') {
      // selectLabel = `this.state.${label}`;
      /**
       * NOTE: for Vue compatibility, use this.xxx instead of this.state.xxx
       * Accessing this.state.xxx in Vue causes a syntax error
       */
      selectLabel = `this.${key}`
    } else {
      const fondKey = Object.keys(this.extraDataMap || {}).find(
        (k) => k === selParentVariable,
      )
      if (fondKey) {
        const propKey = this.extraDataMap?.[fondKey].key
        const pathList = this.treeFindPath(
          childrenVariableList,
          (data) => data.key === key,
          'label',
        )
        selectLabel = `this.${propKey}.${pathList.join('.')}`
      }
    }
    if (selectLabel) this.onSelectItem(selectLabel)
  }

  renderTitle = () => {
    return (
      <Flex align="center" gap={4}>
        <span>{intl('VariableBinding')}</span>
        <Button
          type="text"
          size="small"
          icon={<MinusOutlined />}
          onClick={() => this.minimizeClick(true)}
        />
      </Flex>
    )
  }

  renderErrorMessage = () => {
    const { isOverFlowMaxSize, maxTextSize } = this.state
    return isOverFlowMaxSize ? (
      <Typography.Text type="danger">
        {intl('ExpressionTooLong', { max: maxTextSize })}
      </Typography.Text>
    ) : null
  }

  isBtnDisable = () => {
    const { jsCode, isOverFlowMaxSize } = this.state

    return jsCode === undefined || jsCode?.length == 0 || isOverFlowMaxSize
  }

  render() {
    const {
      visiable,
      variableListMap,
      selParentVariable,
      childrenVariableList,
      helpText,
      jsCode,
      searchValue,
      minimize,
      expandedKeys,
      autoExpandParent,
      isOverFlowMaxSize,
    } = this.state

    const filterTreeNode: TreeProps['filterTreeNode'] = (node) =>
      !!this.matchedKeys?.includes(String(node.key))

    return (
      <div>
        {minimize ? (
          <Card size="small" className="vs-variable-minimize">
            <Flex align="center" gap={8}>
              <Typography.Link onClick={() => this.minimizeClick(false)}>
                {intl('VariableBinding')}
              </Typography.Link>
              <Button
                type="text"
                size="small"
                icon={<ExpandOutlined />}
                onClick={() => this.minimizeClick(false)}
              />
              <Button
                type="text"
                size="small"
                icon={<CloseOutlined />}
                onClick={this.closeDialog}
              />
            </Flex>
          </Card>
        ) : null}

        <Modal
          open={!minimize && visiable}
          centered
          width={848}
          title={this.renderTitle()}
          onCancel={this.closeDialog}
          footer={this.renderBottom()}
          getContainer={
            document.getElementById('engine-popup-container') ?? undefined
          }
        >
          <Flex className="variable-dialog-body" gap={16}>
            <Flex vertical gap={8} style={{ width: 340 }}>
              <Typography.Text strong>{intl('VariableList')}</Typography.Text>
              <Card
                size="small"
                styles={{ body: { display: 'flex', height: 392, padding: 0 } }}
              >
                <Menu
                  mode="inline"
                  inlineIndent={12}
                  style={{ width: 140, flex: 'none' }}
                  selectedKeys={selParentVariable ? [selParentVariable] : []}
                  onClick={({ key }) => this.onVariableItemClick(key)}
                  items={Object.keys(variableListMap).map((key) => ({
                    key,
                    label: variableListMap[key].name,
                  }))}
                />
                <Flex vertical style={{ flex: 1, minWidth: 0 }}>
                  <Input
                    suffix={<SearchOutlined />}
                    placeholder={intl('Search')}
                    value={searchValue}
                    aria-label={intl('Search')}
                    style={{ margin: 8, width: 'auto' }}
                    onChange={(e) =>
                      this.onVariableSearchChange(e.target.value)
                    }
                  />
                  <div style={{ flex: 1, overflow: 'auto' }}>
                    <Tree
                      blockNode
                      treeData={childrenVariableList}
                      fieldNames={{ title: 'label' }}
                      onSelect={(keys) =>
                        this.onSelectTreeNode(keys.map(String))
                      }
                      defaultExpandAll
                      filterTreeNode={filterTreeNode}
                      expandedKeys={expandedKeys}
                      autoExpandParent={autoExpandParent}
                      onExpand={(keys) => this.handleExpand(keys.map(String))}
                    />
                  </div>
                </Flex>
              </Card>
            </Flex>

            <Flex vertical gap={8} style={{ flex: 1, minWidth: 0 }}>
              <Flex gap={8} align="center">
                <Typography.Text strong>{intl('Bind')}</Typography.Text>
                {this.renderErrorMessage()}
              </Flex>
              <Card
                id="jsEditorDom"
                size="small"
                styles={{ body: { padding: 0 } }}
                style={
                  isOverFlowMaxSize ? { borderColor: '#ff4d4f' } : undefined
                }
              >
                <MonacoEditor
                  value={jsCode}
                  {...defaultEditorProps}
                  {...defaultEditorOption}
                  {...{ language: 'javascript' }}
                  onChange={this.updateCode}
                  editorDidMount={(_monaco, editor) =>
                    this.editorDidMount(editor)
                  }
                />
              </Card>
              <Typography.Text strong>{intl('Usage')}</Typography.Text>
              <Typography.Paragraph type="secondary">
                <span dangerouslySetInnerHTML={{ __html: helpText }} />
              </Typography.Paragraph>
            </Flex>
          </Flex>
        </Modal>
      </div>
    )
  }
}
