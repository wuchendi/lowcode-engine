// The props edited as a list: the fields of their records, as the docs give them.

/** A value that is new in every record. */
const UNIQUE = '$unique'
/** The initial value of a record; the engine makes the function of its code. */
const initialOf = (value) =>
  Object.values(value).includes(UNIQUE)
    ? {
        type: 'JSFunction',
        value: `() => (${JSON.stringify(value).replaceAll(
          JSON.stringify(UNIQUE),
          'Math.random().toString(36).slice(2, 8)',
        )})`,
      }
    : value

const STRING = 'StringSetter'
const NUMBER = 'NumberSetter'
const BOOL = 'BoolSetter'
const FUNCTION = 'FunctionSetter'
const COLOR = 'ColorSetter'
const JSON_SETTER = { componentName: 'JsonSetter' }
/** Of several setters, only those with props need a config. */
const several = (...names) =>
  names.map((name) =>
    typeof name === 'string' ? { componentName: name } : name,
  )
const KEY = several(STRING, NUMBER)
const SIZE = several(NUMBER, STRING)
const SLOT = {
  componentName: 'SlotSetter',
  initialValue: { type: 'JSSlot', value: [] },
}
const NODE = several(STRING, SLOT)
const choice = (...values) => ({
  componentName: values.length <= 4 ? 'RadioGroupSetter' : 'SelectSetter',
  props: { options: values.map((value) => ({ title: value, value })) },
})

const array = (props) => [{ componentName: 'ArraySetter', props }, JSON_SETTER]
/** A list of plain values. */
const plain = (exports.plain = (itemSetter = STRING) => array({ itemSetter }))

/**
 * A list of records. `fields`: `[name, zh, en, setter]`, the name with a star
 * when the row of the list shows it.
 */
const records = (initialValue, fields, childrenKey) =>
  array({
    itemSetter: {
      componentName: 'ObjectSetter',
      initialValue: initialOf(initialValue),
      props: {
        config: {
          items: fields.map(([name, zh, en, setter = STRING]) => ({
            name: name.replace('*', ''),
            title: { type: 'i18n', 'zh-CN': zh, 'en-US': en },
            setter,
            ...(name.endsWith('*') ? { isRequired: true } : {}),
          })),
        },
      },
    },
    ...(childrenKey ? { childrenKey } : {}),
  })
const tree = (initialValue, fields) => records(initialValue, fields, 'children')

const DISABLED = ['disabled', '是否禁用', 'Disabled', BOOL]
const LABEL = ['label*', '文本', 'Label']
const NODE_LABEL = ['label*', '文本', 'Label', NODE]
const TITLE = ['title*', '标题', 'Title']
const NODE_TITLE = ['title*', '标题', 'Title', NODE]
const VALUE = ['value*', '值', 'Value', KEY]
const ITEM_KEY = ['key*', '唯一标识', 'Key']
const TEXT = ['text*', '文本', 'Text']

const OPTION_FIELDS = [LABEL, VALUE, DISABLED]
const OPTION_INITIAL = { label: '选项', value: UNIQUE }
const option = records(OPTION_INITIAL, OPTION_FIELDS)
const cascade = tree(OPTION_INITIAL, OPTION_FIELDS)
const filter = records({ text: '选项', value: UNIQUE }, [TEXT, VALUE])
const transfer = (name) =>
  records({ key: UNIQUE, [name]: '选项' }, [
    ITEM_KEY,
    [`${name}*`, '文本', 'Label'],
    ...(name === 'title' ? [['description', '描述', 'Description']] : []),
    DISABLED,
  ])
const keys = plain()

// ---------- Element UI and Element Plus ----------
const elementTree = tree({ id: UNIQUE, label: '节点' }, [
  ['id*', '唯一标识', 'Key', KEY],
  LABEL,
  DISABLED,
])
const element = {
  'ElCascader.options': cascade,
  'ElCascaderPanel.options': cascade,
  'ElCheckboxGroup.v-model': keys,
  'ElColorPicker.predefine': plain(COLOR),
  'ElImage.previewSrcList': keys,
  'ElMenu.defaultOpeneds': keys,
  'ElRate.colors': plain(COLOR),
  'ElRate.texts': keys,
  'ElTable.expandRowKeys': keys,
  'ElTableColumn.filters': filter,
  'ElTableColumn.filteredValue': keys,
  'ElTransfer.data': transfer('label'),
  'ElTransfer.leftDefaultChecked': keys,
  'ElTransfer.rightDefaultChecked': keys,
  'ElTransfer.v-model': keys,
  'ElTree.data': elementTree,
  'ElTree.defaultCheckedKeys': keys,
  'ElTree.defaultExpandedKeys': keys,
}
const files = records({ name: 'food.jpg', url: '#' }, [
  ['name*', '文件名', 'Name'],
  ['url*', '地址', 'URL'],
])
const elementPlusShortcuts = records({ text: '今天' }, [
  TEXT,
  ['value', '日期', 'Value', FUNCTION],
])

// ---------- Ant Design and Ant Design Vue ----------
const ALIGN = ['align', '对齐方式', 'Align', choice('left', 'center', 'right')]
const antdTree = (...more) =>
  tree({ key: UNIQUE, title: '节点' }, [
    ITEM_KEY,
    TITLE,
    ...more,
    DISABLED,
    ['disableCheckbox', '禁用复选框', 'Disable checkbox', BOOL],
    ['selectable', '是否可选中', 'Selectable', BOOL],
    ['isLeaf', '是否叶子节点', 'Leaf', BOOL],
  ])
const treeSelect = (name) =>
  tree({ value: UNIQUE, [name]: '节点' }, [
    VALUE,
    [`${name}*`, '文本', 'Label'],
    DISABLED,
    ['disableCheckbox', '禁用复选框', 'Disable checkbox', BOOL],
    ['selectable', '是否可选中', 'Selectable', BOOL],
  ])
const antdColumns = (render, ...more) =>
  tree({ title: '列', dataIndex: 'name', key: UNIQUE }, [
    TITLE,
    ['dataIndex*', '数据字段', 'Data index'],
    ['key', '唯一标识', 'Key'],
    ['width', '宽度', 'Width', SIZE],
    ALIGN,
    ['fixed', '固定列', 'Fixed', choice('left', 'right')],
    ['ellipsis', '自动省略', 'Ellipsis', BOOL],
    ['filters', '筛选项', 'Filters', filter],
    [render, '渲染函数', 'Render', FUNCTION],
    ...more,
  ])
const routes = tree({ path: UNIQUE, breadcrumbName: '页面' }, [
  ['breadcrumbName*', '文本', 'Label'],
  ['path*', '路径', 'Path'],
])
const anchor = (title) =>
  tree({ key: UNIQUE, href: '#', title: '链接' }, [
    ITEM_KEY,
    ['href*', '地址', 'URL'],
    title,
    ['target', '打开方式', 'Target'],
  ])
const tabs = records({ key: UNIQUE, tab: '标签' }, [
  ITEM_KEY,
  ['tab*', '标题', 'Title'],
])
const STATUS = [
  'status',
  '状态',
  'Status',
  choice('wait', 'process', 'finish', 'error'),
]
const menu = (label, icon) =>
  tree({ key: UNIQUE, label: '菜单项' }, [
    ITEM_KEY,
    label,
    ['icon', '图标', 'Icon', icon],
    DISABLED,
    ['danger', '错误状态', 'Danger', BOOL],
    ['title', '悬浮标题', 'Tooltip'],
    ['type', '类型', 'Type', choice('group', 'divider')],
  ])
const rules = (...more) =>
  records({ required: true, message: '必填项' }, [
    ['required*', '是否必填', 'Required', BOOL],
    ['message*', '错误信息', 'Message'],
    [
      'type',
      '类型',
      'Type',
      choice('string', 'number', 'boolean', 'url', 'email'),
    ],
    ['min', '最小值', 'Min', NUMBER],
    ['max', '最大值', 'Max', NUMBER],
    ['len', '长度', 'Length', NUMBER],
    ['whitespace', '禁止空白', 'Whitespace', BOOL],
    ['validator', '自定义校验', 'Validator', FUNCTION],
    ...more,
  ])
/** Ant Design Vue, both versions. */
const antdVue = {
  'ABreadcrumb.routes': routes,
  'ACard.tabList': tabs,
  'ACascader.options': cascade,
  'ACheckboxGroup.options': option,
  'ADropdown.trigger': keys,
  'ADropdownButton.trigger': keys,
  'ARadioGroup.options': option,
  'ASelect.options': option,
  'ATable.columns': antdColumns('customRender'),
  'ATable.sortDirections': keys,
  'ATableColumn.filters': filter,
  'ATableColumn.sortDirections': keys,
  'ATransfer.dataSource': transfer('title'),
  'ATree.treeData': antdTree(),
}

// ---------- Vant ----------
const address = records(
  { id: UNIQUE, name: '张三', tel: '13000000000', address: '浙江省杭州市' },
  [
    ['name*', '姓名', 'Name'],
    ['tel*', '电话', 'Phone'],
    ['address*', '地址', 'Address'],
    ['id', '唯一标识', 'ID', KEY],
    ['isDefault', '是否默认', 'Default', BOOL],
  ],
)
const coupons = records(
  {
    id: UNIQUE,
    name: '优惠券',
    condition: '无门槛',
    value: 150,
    valueDesc: '1.5',
    unitDesc: '元',
    startAt: 1489104000,
    endAt: 1914592000,
  },
  [
    ['name*', '名称', 'Name'],
    ['condition*', '满减条件', 'Condition'],
    ['value*', '优惠金额（分）', 'Value (cents)', NUMBER],
    ['valueDesc*', '优惠文案', 'Value text'],
    ['id', '唯一标识', 'ID', KEY],
    ['unitDesc', '单位文案', 'Unit'],
    ['startAt', '开始时间戳（秒）', 'Start (seconds)', NUMBER],
    ['endAt', '结束时间戳（秒）', 'End (seconds)', NUMBER],
    ['description', '描述', 'Description'],
    ['reason', '不可用原因', 'Reason'],
  ],
)
const textOption = [TEXT, VALUE]
const ITEM_COLOR = ['color', '颜色', 'Color', COLOR]
const vant = (icon) => {
  const ICON = ['icon', '图标', 'Icon', icon]
  return {
    'VanActionSheet.actions': (more) =>
      records({ name: '选项' }, [
        ['name*', '名称', 'Name'],
        ['subname', '描述', 'Description'],
        ITEM_COLOR,
        ...(more ? [ICON] : []),
        ['loading', '是否加载中', 'Loading', BOOL],
        DISABLED,
      ]),
    'VanAddressEdit.searchResult': records(
      { name: '地点', address: '浙江省杭州市' },
      [
        ['name*', '名称', 'Name'],
        ['address*', '地址', 'Address'],
      ],
    ),
    'VanAddressList.disabledList': address,
    'VanAddressList.list': address,
    'VanCascader.options': tree({ text: '选项', value: UNIQUE }, [
      ...textOption,
      ITEM_COLOR,
      DISABLED,
    ]),
    'VanCheckboxGroup.v-model': keys,
    'VanContactList.list': records(
      { id: UNIQUE, name: '张三', tel: '13000000000' },
      [
        ['name*', '姓名', 'Name'],
        ['tel*', '电话', 'Phone'],
        ['id', '唯一标识', 'ID', KEY],
        ['isDefault', '是否默认', 'Default', BOOL],
      ],
    ),
    'VanCouponCell.coupons': coupons,
    'VanCouponList.coupons': coupons,
    'VanCouponList.disabledCoupons': coupons,
    'VanDropdownItem.options': (more) =>
      records({ text: '选项', value: UNIQUE }, [
        ...textOption,
        ICON,
        ...(more ? [DISABLED] : []),
      ]),
    'VanField.rules': records({ required: true, message: '必填项' }, [
      ['required*', '是否必填', 'Required', BOOL],
      ['message*', '错误信息', 'Message'],
      [
        'trigger',
        '触发时机',
        'Trigger',
        choice('onChange', 'onSubmit', 'onBlur'),
      ],
      ['validator', '自定义校验', 'Validator', FUNCTION],
      ['formatter', '格式化函数', 'Formatter', FUNCTION],
    ]),
    'VanPicker.columns': (more) =>
      more
        ? tree({ text: '选项', value: UNIQUE }, [...textOption, DISABLED])
        : records({ values: ['选项一', '选项二'], defaultIndex: 0 }, [
            ['values*', '选项', 'Values', plain()],
            ['defaultIndex', '默认选中项的索引', 'Default index', NUMBER],
          ]),
    'VanPopover.actions': (more) =>
      records({ text: '选项' }, [
        TEXT,
        ['icon*', '图标', 'Icon', icon],
        ...(more ? [ITEM_COLOR] : []),
        DISABLED,
      ]),
    'VanShareSheet.options': records({ name: '微信', icon: 'wechat' }, [
      ['name*', '名称', 'Name'],
      ['icon*', '图标', 'Icon'],
      ['description', '描述', 'Description'],
    ]),
    'VanTreeSelect.items': records({ text: '分类', children: [] }, [
      TEXT,
      ['badge', '徽标', 'Badge', KEY],
      ['dot', '小红点', 'Dot', BOOL],
      [
        'children',
        '选项',
        'Options',
        records({ text: '选项', id: UNIQUE }, [
          TEXT,
          ['id*', '唯一标识', 'ID', KEY],
          DISABLED,
        ]),
      ],
    ]),
  }
}
/** Vant's records with fields of version 4 (`later`). */
const vantOf = (icon, later) =>
  Object.fromEntries(
    Object.entries(vant(icon)).map(([path, list]) => [
      path,
      typeof list === 'function' ? list(later) : list,
    ]),
  )

/** The lists of a library by `Component.prop`; its icon setters. */
exports.listsOf = (lib, { string, node }) =>
  ({
    'element-ui': () => ({
      ...element,
      'ElRate.iconClasses': plain(string[0]),
      'ElUpload.fileList': files,
    }),
    'element-plus': () => ({
      ...element,
      'ElCheckboxGroup.options': option,
      'ElColorPickerPanel.predefine': plain(COLOR),
      'ElDatePicker.shortcuts': elementPlusShortcuts,
      'ElDatePickerPanel.shortcuts': elementPlusShortcuts,
      'ElMention.options': option,
      'ElPopover.triggerKeys': keys,
      'ElRadioGroup.options': option,
      'ElSegmented.options': option,
      'ElSelect.options': option,
      'ElSelectV2.options': option,
      'ElTableV2.columns': records(
        { key: UNIQUE, dataKey: 'name', title: '列', width: 150 },
        [
          TITLE,
          ['dataKey*', '数据字段', 'Data key'],
          ['width*', '宽度', 'Width', NUMBER],
          ITEM_KEY,
          ALIGN,
          ['flexGrow', '放大比例', 'Flex grow', NUMBER],
          ['minWidth', '最小宽度', 'Min width', NUMBER],
          ['maxWidth', '最大宽度', 'Max width', NUMBER],
          ['sortable', '是否可排序', 'Sortable', BOOL],
          ['hidden', '是否隐藏', 'Hidden', BOOL],
        ],
      ),
      'ElTableV2.defaultExpandedRowKeys': keys,
      'ElTableV2.expandedRowKeys': keys,
      'ElTooltip.triggerKeys': keys,
      'ElTreeSelect.data': cascade,
      'ElTreeSelect.defaultCheckedKeys': keys,
      'ElTreeSelect.defaultExpandedKeys': keys,
      'ElTreeV2.data': elementTree,
      'ElTreeV2.defaultCheckedKeys': keys,
      'ElTreeV2.defaultExpandedKeys': keys,
      'ElUpload.v-model:file-list': files,
      ...Object.fromEntries(
        [
          'Cascader',
          'DatePicker',
          'Select',
          'SelectV2',
          'TimePicker',
          'Tooltip',
          'TreeSelect',
        ].map((name) => [`El${name}.fallbackPlacements`, keys]),
      ),
    }),
    antd1: () => ({
      ...antdVue,
      'AFormModelItem.rules': rules(),
      'ATree.v-model': keys,
      'ATreeSelect.treeData': treeSelect('title'),
    }),
    antd4: () => ({
      ...antdVue,
      'AAnchor.items': anchor(TITLE),
      'AAutoComplete.options': option,
      'AFormItem.rules': rules(),
      'AMentions.options': option,
      'AMenu.items': menu(LABEL, node),
      'ASegmented.options': option,
      'ASteps.items': records({ title: '步骤' }, [
        TITLE,
        ['description*', '描述', 'Description'],
        ['subTitle', '子标题', 'Subtitle'],
        STATUS,
        DISABLED,
      ]),
      'ATree.v-model:checkedKeys': keys,
      'ATreeSelect.treeData': treeSelect('label'),
    }),
    antd6: () => {
      const ICON = ['icon', '图标', 'Icon', node]
      const nodeOption = records(OPTION_INITIAL, [NODE_LABEL, VALUE, DISABLED])
      return {
        'Anchor.items': anchor(NODE_TITLE),
        'AutoComplete.options': nodeOption,
        'BorderBeam.items': records({ color: '#1677ff', size: 100 }, [
          ['color*', '颜色', 'Color', COLOR],
          ['size*', '尺寸', 'Size', SIZE],
          ['lineWidth', '线宽', 'Line width', SIZE],
          ['outset', '外扩距离', 'Outset', SIZE],
        ]),
        'Breadcrumb.items': records({ title: '页面' }, [
          NODE_TITLE,
          ['href*', '地址', 'URL'],
          ['path', '路径', 'Path'],
        ]),
        'Card.tabList': records({ key: UNIQUE, label: '标签' }, [
          ITEM_KEY,
          NODE_LABEL,
          ICON,
          DISABLED,
        ]),
        'Cascader.options': cascade,
        'Cascader.Panel.options': cascade,
        'Checkbox.Group.options': nodeOption,
        'Collapse.items': records(
          { key: UNIQUE, label: '面板', children: '内容' },
          [
            ITEM_KEY,
            NODE_LABEL,
            ['children', '内容', 'Content', NODE],
            ['extra', '额外内容', 'Extra', NODE],
            ['showArrow', '是否显示箭头', 'Show arrow', BOOL],
            ['forceRender', '强制渲染', 'Force render', BOOL],
            [
              'collapsible',
              '触发区域',
              'Collapsible',
              choice('header', 'icon', 'disabled'),
            ],
          ],
        ),
        'ColorPicker.presets': records(
          { label: '预设', colors: ['#1677ff', '#52c41a'] },
          [
            NODE_LABEL,
            ['colors*', '颜色', 'Colors', plain(COLOR)],
            ['defaultOpen', '默认展开', 'Default open', BOOL],
          ],
        ),
        'Descriptions.items': records(
          { key: UNIQUE, label: '标签', children: '内容' },
          [
            NODE_LABEL,
            ['children*', '内容', 'Content', NODE],
            ['span', '列数', 'Span', NUMBER],
          ],
        ),
        'Dropdown.trigger': keys,
        'Form.Item.rules': rules([
          'warningOnly',
          '仅警告',
          'Warning only',
          BOOL,
        ]),
        'Image.PreviewGroup.items': keys,
        'Masonry.items': records({ key: UNIQUE, data: {}, children: '内容' }, [
          ITEM_KEY,
          ['children*', '内容', 'Content', NODE],
          ['column', '所在列', 'Column', NUMBER],
          ['height', '高度', 'Height', NUMBER],
        ]),
        'Mentions.options': nodeOption,
        'Menu.items': menu(NODE_LABEL, node),
        'Radio.Group.options': nodeOption,
        'Rate.tooltips': keys,
        'Segmented.options': records(OPTION_INITIAL, [
          NODE_LABEL,
          VALUE,
          ICON,
          DISABLED,
          ['tooltip', '文字提示', 'Tooltip'],
        ]),
        'Select.options': nodeOption,
        'Steps.items': records({ title: '步骤' }, [
          NODE_TITLE,
          ['content*', '描述', 'Content', NODE],
          ['subTitle', '子标题', 'Subtitle', NODE],
          ICON,
          STATUS,
          DISABLED,
        ]),
        'Table.columns': antdColumns('render', [
          'hidden',
          '是否隐藏',
          'Hidden',
          BOOL,
        ]),
        'Table.sortDirections': keys,
        'Table.Column.filters': filter,
        'Table.Column.responsive': plain(
          choice('xs', 'sm', 'md', 'lg', 'xl', 'xxl'),
        ),
        'Table.Column.sortDirections': keys,
        'Tabs.items': records(
          { key: UNIQUE, label: '标签', children: '内容' },
          [
            ITEM_KEY,
            NODE_LABEL,
            ['children', '内容', 'Content', NODE],
            ICON,
            DISABLED,
            ['closable', '是否可关闭', 'Closable', BOOL],
            ['forceRender', '强制渲染', 'Force render', BOOL],
          ],
        ),
        'Tag.CheckableTagGroup.options': nodeOption,
        'Timeline.items': records({ content: '内容' }, [
          ['content*', '内容', 'Content', NODE],
          ['title*', '标题', 'Title', NODE],
          ITEM_COLOR,
          ICON,
          ['loading', '是否加载中', 'Loading', BOOL],
          ['placement', '位置', 'Placement', choice('start', 'end')],
        ]),
        'Transfer.actions': keys,
        'Transfer.dataSource': transfer('title'),
        'Transfer.titles': keys,
        'Tree.checkedKeys': keys,
        'Tree.treeData': antdTree(ICON),
        'TreeSelect.treeData': treeSelect('title'),
      }
    },
    vant2: () => vantOf(string, false),
    vant4: () => vantOf(string, true),
  })[lib]()
