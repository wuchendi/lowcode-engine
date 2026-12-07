// The library components without a meta, one section per library (the keys of
// paths.cjs), checked by the `materials` tests (packages/materials/coverage.ts):
// a library component is covered by a meta or listed here with a reason.
//   service     functions, directives and providers: nothing rendered on a page
//   deprecated  the library replaced it
//   alias       the same as a covered component (`of`)
//   internal    not composed on a page
//   missing     to be added
// Paths are the ones of the library: `Upload.Dragger` is the `Dragger` static of
// the `Upload` export; a component with several paths goes under its export.

/** Entries sharing a reason. */
const each = (reason, ...names) =>
  Object.fromEntries(names.map((name) => [name, reason]))

const PICKER = {
  of: 'DatePicker',
  reason: 'the DatePicker with a preset `picker` prop',
}

module.exports = {
  'element-ui': {
    service: {
      ...each('service function', 'Message', 'MessageBox', 'Notification'),
      Loading: 'the v-loading directive and its service',
      InfiniteScroll: 'the v-infinite-scroll directive',
    },
    internal: {
      CollapseTransition: 'a transition, without a DOM of its own',
      Spinner: 'undocumented',
    },
  },
  vant2: {
    service: {
      ...each('service function', 'Dialog', 'ImagePreview', 'Notify', 'Toast'),
      Lazyload: 'the v-lazy directive',
    },
    internal: {
      Coupon: 'undocumented, an item of CouponList',
      Info: 'undocumented, the badge of other components',
      ...each(
        'a part of Sku, which lays them out itself',
        'Sku.SkuActions',
        'Sku.SkuHeader',
        'Sku.SkuHeaderItem',
        'Sku.SkuMessages',
        'Sku.SkuRow',
        'Sku.SkuRowItem',
        'Sku.SkuRowPropItem',
        'Sku.SkuStepper',
      ),
    },
  },
  antd1: {
    service: {
      Base: 'a plugin installing the shared directives',
    },
    alias: {
      'AutoComplete.OptGroup': {
        of: 'Select.OptGroup',
        reason: 'the option group of the select AutoComplete renders',
      },
      'AutoComplete.Option': {
        of: 'Select.Option',
        reason: 'the option of the select AutoComplete renders',
      },
    },
    internal: {
      'Tabs.TabContent': 'undocumented, rendered by Tabs',
    },
  },
  'element-plus': {
    service: {
      ...each(
        'service function',
        'ElLoadingService',
        'ElMessage',
        'ElMessageBox',
        'ElNotification',
      ),
      ...each(
        'directive',
        'ClickOutside',
        'ElInfiniteScroll',
        'ElLoadingDirective',
        'ElPopoverDirective',
        'Mousewheel',
        'TrapFocus',
      ),
      ElConfigProvider: 'provides the global configuration',
      ElLoading: 'the plugin of the v-loading directive and its service',
    },
    internal: {
      CommonPicker: 'the base of the date and time pickers',
      CommonProps: 'prop definitions, not a component',
      ElAutoResizer: 'passes its size to a scoped slot (TableV2)',
      ElCollapseTransition: 'a transition, without a DOM of its own',
      ElOverlay: 'the mask of Dialog and Drawer, undocumented',
      ...each(
        'the base of the tooltips, undocumented',
        'ElPopper',
        'ElPopperArrow',
        'ElPopperContent',
        'ElPopperTrigger',
      ),
      TimePickPanel: 'the panel of TimePicker',
      ...each(
        'the virtual scrolling of SelectV2 and TableV2, undocumented',
        'DynamicSizeGrid',
        'DynamicSizeList',
        'FixedSizeGrid',
        'FixedSizeList',
      ),
    },
  },
  vant4: {
    service: {
      Lazyload: 'the v-lazy directive',
    },
    internal: {
      Coupon: 'undocumented, an item of CouponList',
    },
  },
  antd4: {
    service: {
      FormItemRest: 'shields its children from the form item',
      StyleProvider: 'provides the CSS-in-JS options',
    },
    deprecated: {
      AnchorLink: 'the `items` of Anchor',
      LocaleProvider: 'ConfigProvider',
    },
    alias: {
      AutoCompleteOptGroup: {
        of: 'SelectOptGroup',
        reason: 'the option group of the select AutoComplete renders',
      },
      AutoCompleteOption: {
        of: 'SelectOption',
        reason: 'the option of the select AutoComplete renders',
      },
      'DatePicker.TimePicker': {
        of: 'TimePicker',
        reason: 'the base of TimePicker, undocumented',
      },
      // Not exported nor registered by the library, unlike its siblings
      'DatePicker.YearPicker': PICKER,
    },
    internal: {
      ...each('CSS-in-JS class', 'Keyframes', 'Theme'),
      SkeletonTitle: 'a line of Skeleton',
      ...each(
        'only inside the summary slot of Table',
        'TableSummary',
        'TableSummaryCell',
        'TableSummaryRow',
      ),
      Typography: 'a bare article element around Title, Text and Paragraph',
      'Typography.Base': 'the base of Title, Text and Paragraph',
    },
  },
  antd6: {
    service: {
      ...each(
        'a provider',
        'App',
        'ConfigProvider',
        'Form.Provider',
        'Tooltip.UniqueProvider',
      ),
    },
    deprecated: {
      BackTop: 'FloatButton.BackTop',
      'Anchor.Link': 'the `items` of Anchor',
      'AutoComplete.Option':
        'the `options` of AutoComplete (Select.Option is the same)',
      ...each(
        'the `items` of Breadcrumb',
        'Breadcrumb.Item',
        'Breadcrumb.Separator',
      ),
      ...each('Space.Compact', 'Button.Group', 'Input.Group'),
      'Collapse.Panel': 'the `items` of Collapse',
      'Descriptions.Item': 'the `items` of Descriptions',
      'Dropdown.Button': 'Space.Compact, Dropdown and Button',
      ...each('List is to be removed', 'List', 'List.Item', 'List.Item.Meta'),
      'Mentions.Option': 'the `options` of Mentions',
      ...each(
        'the `items` of Menu',
        'Menu.Divider',
        'Menu.Item',
        'Menu.ItemGroup',
        'Menu.SubMenu',
      ),
      'Select.OptGroup': 'the `options` of Select',
      'Statistic.Countdown': 'Statistic.Timer',
      'Tabs.TabPane': 'the `items` of Tabs',
      'Timeline.Item': 'the `items` of Timeline',
      ...each(
        'the `treeData` of the tree',
        'Tree.TreeNode',
        'TreeSelect.TreeNode',
      ),
    },
    alias: {
      'DatePicker.MonthPicker': PICKER,
      'DatePicker.QuarterPicker': PICKER,
      'DatePicker.WeekPicker': PICKER,
      'DatePicker.YearPicker': PICKER,
      'DatePicker.TimePicker': {
        of: 'TimePicker',
        reason: 'the DatePicker in its time mode',
      },
    },
    internal: {
      'Alert.ErrorBoundary': 'catches render errors',
      'Form.ErrorList': 'the messages of Form.Item, for render functions',
      'Form.List': 'takes a render function',
      ...each(
        'returned by the `summary` function of Table',
        'Table.Summary',
        'Table.Summary.Cell',
        'Table.Summary.Row',
      ),
      ...each(
        'a part of Transfer',
        'Transfer.List',
        'Transfer.Operation',
        'Transfer.Search',
      ),
      Typography: 'a bare article element around Title, Text and Paragraph',
    },
  },
}
