// Which components hold children: one section per library (the keys of
// paths.cjs), every component of its metas under one class. `generate.cjs` takes
// `isContainer` from it and the `materials` tests (packages/materials/containers.ts)
// compare both, so a new component has to be decided here. What counts is what
// the library renders, not what its docs list.
//   container  renders its children as content, or is made of them (Tabs, Select)
// The others take no children:
//   text    its children are a text: a button, a tag, a label
//   leaf    renders no children; at most named slots, which are props
//   data    made of a prop (`items`, `options`), or read by its parent as data
//   part    its children replace or complete an inner part: an input, the
//           toolbar of a picker, the icon of a back-to-top button
//   scoped  its children are a template, rendered for its data

const NOT_CONTAINERS = ['text', 'leaf', 'data', 'part', 'scoped']

/** The names of a list. */
const words = (text) => text.trim().split(/\s+/)
const library = (section) =>
  Object.fromEntries(
    Object.entries(section).map(([kind, text]) => [kind, words(text)]),
  )

const CONTAINERS = {
  'element-ui': library({
    container: `
      ElAside ElBadge ElBreadcrumb ElButtonGroup ElCard ElCarousel ElCarouselItem
      ElCheckboxGroup ElCol ElCollapse ElCollapseItem ElContainer ElDescriptions
      ElDescriptionsItem ElDialog ElDrawer ElDropdown ElDropdownMenu ElEmpty
      ElFooter ElForm ElFormItem ElHeader ElMain ElMenu ElMenuItemGroup
      ElOptionGroup ElPopover ElRadioGroup ElRow ElScrollbar ElSelect ElSkeleton
      ElSteps ElSubmenu ElTabPane ElTable ElTabs ElTimeline ElTimelineItem
      ElTooltip ElUpload`,
    text: `
      ElAlert ElAvatar ElBreadcrumbItem ElButton ElCheckbox ElCheckboxButton
      ElDivider ElDropdownItem ElLink ElMenuItem ElOption ElRadio ElRadioButton
      ElTag`,
    leaf: `
      ElColorPicker ElDatePicker ElIcon ElImage ElInput ElInputNumber ElPageHeader
      ElPopconfirm ElProgress ElRate ElResult ElSkeletonItem ElSlider ElStatistic
      ElStep ElSwitch ElTimePicker ElTimeSelect`,
    part: 'ElBacktop ElPagination',
    scoped: `
      ElAutocomplete ElCalendar ElCascader ElCascaderPanel ElTableColumn ElTransfer
      ElTree`,
  }),
  'element-plus': library({
    container: `
      ElAffix ElAnchor ElAside ElAvatarGroup ElBadge ElBreadcrumb ElButtonGroup
      ElCard ElCarousel ElCarouselItem ElCheckboxGroup ElCol ElCollapse
      ElCollapseItem ElContainer ElDescriptions ElDescriptionsItem ElDialog
      ElDrawer ElDropdown ElDropdownMenu ElEmpty ElFooter ElForm ElFormItem
      ElHeader ElIcon ElImageViewer ElMain ElMenu ElMenuItem ElMenuItemGroup
      ElOptionGroup ElPageHeader ElPopover ElRadioGroup ElRow ElScrollbar ElSelect
      ElSkeleton ElSpace ElSplitter ElSplitterPanel ElSteps ElSubMenu ElTabPane
      ElTable ElTabs ElTimeline ElTimelineItem ElTooltip ElTour ElTourStep ElUpload
      ElWatermark`,
    text: `
      ElAlert ElAnchorLink ElAvatar ElBreadcrumbItem ElButton ElCheckbox
      ElCheckboxButton ElCheckTag ElDivider ElDropdownItem ElLink
      ElOption ElRadio ElRadioButton ElTag ElText`,
    leaf: `
      ElColorPicker ElColorPickerPanel ElCountdown ElImage ElInput ElInputNumber
      ElInputOtp ElInputTag ElPopconfirm ElRate ElResult ElSkeletonItem ElSlider
      ElStatistic ElStep ElSvgIcon ElSwitch ElTimePicker ElTimeSelect`,
    data: 'ElMention ElTableV2',
    part: 'ElBacktop ElPagination ElProgress',
    scoped: `
      ElAutocomplete ElCalendar ElCascader ElCascaderPanel ElDatePicker
      ElDatePickerPanel ElSegmented ElSelectV2 ElTableColumn ElTransfer ElTree
      ElTreeSelect ElTreeV2`,
  }),
  vant2: library({
    container: `
      VanActionSheet VanAddressEdit VanAddressList VanBadge VanCell VanCellGroup
      VanCheckboxGroup VanCol VanCollapse VanCollapseItem VanDialog VanDropdownItem
      VanDropdownMenu VanEmpty VanForm VanGoodsAction VanGrid VanGridItem VanImage
      VanIndexBar VanList VanNotify VanOverlay VanPanel VanPopover VanPopup
      VanPullRefresh VanRadioGroup VanRow VanSidebar VanSkeleton VanStep VanSteps
      VanSticky VanSubmitBar VanSwipe VanSwipeCell VanSwipeItem VanTab VanTabbar
      VanTabs VanUploader`,
    text: `
      VanButton VanCheckbox VanDivider VanGoodsActionButton VanGoodsActionIcon
      VanIndexAnchor VanLoading VanNoticeBar VanRadio VanTabbarItem VanTag`,
    leaf: `
      VanArea VanCalendar VanCard VanCascader VanContactCard VanContactEdit
      VanCouponCell VanField VanImagePreview VanNavBar VanNumberKeyboard
      VanPagination VanPasswordInput VanProgress VanRate VanSearch VanSidebarItem
      VanSku VanSlider VanStepper VanSwitch VanSwitchCell`,
    data: 'VanContactList VanCouponList VanShareSheet VanTreeSelect',
    part: 'VanCircle VanDatetimePicker VanIcon VanPicker',
    scoped: 'VanCountDown',
  }),
  vant4: library({
    container: `
      VanActionBar VanActionSheet VanAddressEdit VanAddressList VanBadge VanBarrage
      VanCell VanCellGroup VanCheckboxGroup VanCol VanCollapse VanCollapseItem
      VanConfigProvider VanDialog VanDropdownItem VanDropdownMenu VanEmpty
      VanFloatingPanel VanForm VanGrid VanGridItem VanImage VanIndexBar VanList
      VanNotify VanOverlay VanPickerGroup VanPopover VanPopup VanPullRefresh
      VanRadioGroup VanRow VanSidebar VanSkeleton VanSpace VanStep VanSteps
      VanSticky VanSubmitBar VanSwipe VanSwipeCell VanSwipeItem VanTab VanTabbar
      VanTabs VanUploader`,
    text: `
      VanActionBarButton VanActionBarIcon VanButton VanCheckbox VanDivider
      VanIndexAnchor VanLoading VanNoticeBar VanRadio VanTabbarItem VanTag`,
    leaf: `
      VanArea VanCalendar VanCard VanCascader VanContactCard VanContactEdit
      VanCouponCell VanDatePicker VanField VanHighlight VanImagePreview VanNavBar
      VanNumberKeyboard VanPagination VanPasswordInput VanPicker VanProgress
      VanRate VanRollingText VanSearch VanSidebarItem VanSignature
      VanSkeletonAvatar VanSkeletonImage VanSkeletonParagraph VanSkeletonTitle
      VanSlider VanStepper VanSwitch VanTextEllipsis VanTimePicker VanToast
      VanWatermark`,
    data: 'VanContactList VanCouponList VanShareSheet VanTreeSelect',
    part: 'VanBackTop VanCircle VanFloatingBubble VanIcon',
    scoped: 'VanCountDown',
  }),
  antd1: library({
    container: `
      AAffix AAnchor ABadge ABreadcrumb AButtonGroup ACard ACardGrid ACarousel
      ACheckboxGroup ACol ACollapse ACollapsePanel AComment AConfigProvider
      ADescriptions ADescriptionsItem ADrawer ADropdown AEmpty AForm AFormItem
      AFormModel AFormModelItem AInputGroup ALayout ALayoutContent ALayoutFooter
      ALayoutHeader ALayoutSider AList AListItem ALocaleProvider AMentions AMenu
      AMenuItemGroup AMenuSubMenu AModal APageHeader APopconfirm APopover
      ARadioGroup AResult ARow ASelect ASelectOptGroup ASkeleton ASpace ASpin
      ASteps ATable ATableColumnGroup ATabs ATabsTabPane ATimeline ATimelineItem
      ATooltip ATree ATreeSelect AUpload AUploadDragger`,
    text: `
      AAnchorLink AAvatar ABreadcrumbItem ABreadcrumbSeparator AButton ACheckbox
      ADivider ADropdownButton AMenuItem ARadio ARadioButton ATag ATagCheckableTag`,
    leaf: `
      AAlert ACalendar ACardMeta AIcon AInput AInputNumber AInputPassword
      AInputSearch AInputTextArea AListItemMeta AMenuDivider APagination AProgress
      ARate ASlider AStatistic AStatisticCountdown AStepsStep ASwitch ATimePicker`,
    data: `
      AMentionsOption ASelectOption ATableColumn ATreeDirectoryTree
      ATreeSelectTreeNode ATreeTreeNode`,
    part: `
      AAutoComplete ABackTop ACascader ADatePicker ADatePickerMonthPicker
      ADatePickerRangePicker ADatePickerWeekPicker`,
    scoped: 'ATransfer',
  }),
  antd4: library({
    container: `
      AAffix AApp AAvatarGroup ABadge ABadgeRibbon ABreadcrumb AButtonGroup ACard
      ACardGrid ACarousel ACheckboxGroup ACol ACollapse ACollapsePanel AComment
      ACompact AConfigProvider ADescriptions ADescriptionsItem ADrawer ADropdown
      AEmpty AFlex AFloatButtonGroup AForm AFormItem AImagePreviewGroup AInputGroup
      ALayout ALayoutContent ALayoutFooter ALayoutHeader ALayoutSider AList
      AListItem AMentions AMenu AMenuItemGroup AModal APageHeader APopconfirm
      APopover ARadioGroup AResult ARow ASelect ASelectOptGroup ASkeleton ASpace
      ASpin ASteps ASubMenu ATabPane ATable ATableColumnGroup ATabs ATimeline
      ATimelineItem ATooltip ATree ATreeSelect AUpload AUploadDragger AWatermark`,
    text: `
      AAvatar ABreadcrumbItem ABreadcrumbSeparator AButton ACheckableTag ACheckbox
      ADivider ADropdownButton AMenuItem ARadio ARadioButton ATag ATypographyLink
      ATypographyParagraph ATypographyText ATypographyTitle`,
    leaf: `
      AAlert ACalendar ACardMeta ADatePicker AFloatButton AIcon AImage AInput
      AInputNumber AInputPassword AInputSearch AListItemMeta AMenuDivider
      AMonthPicker APagination AProgress AQRCode AQuarterPicker ARangePicker ARate
      ASkeletonAvatar ASkeletonButton ASkeletonImage ASkeletonInput ASlider
      AStatistic AStatisticCountdown AStep ASwitch ATextarea ATimePicker
      ATimeRangePicker AWeekPicker`,
    data: `
      AAnchor ADirectoryTree AMentionsOption ASegmented ASelectOption ATableColumn
      ATour ATreeNode ATreeSelectNode`,
    part: 'AAutoComplete ABackTop ACascader',
    scoped: 'ATransfer',
  }),
  antd6: library({
    container: `
      Affix Avatar.Group Badge Badge.Ribbon BorderBeam Card Card.Grid Carousel
      Checkbox.Group Col Drawer Dropdown Empty Flex FloatButton.Group Form Form.Item
      Image.PreviewGroup Layout Layout.Content Layout.Footer Layout.Header
      Layout.Sider Modal Popconfirm Popover Radio.Group Result Row Skeleton
      Skeleton.Node Space Space.Addon Space.Compact Spin Splitter Splitter.Panel
      Table Table.ColumnGroup Tooltip Upload Upload.Dragger Watermark`,
    text: `
      Avatar Button Checkbox Divider Radio Radio.Button Tag Tag.CheckableTag
      Typography.Link Typography.Paragraph Typography.Text Typography.Title`,
    leaf: `
      Alert Calendar Card.Meta DatePicker DatePicker.RangePicker FloatButton
      FloatButton.BackTop Icon Image Input Input.OTP Input.Password Input.Search
      Input.TextArea InputNumber Pagination Progress QRCode Rate Skeleton.Avatar
      Skeleton.Button Skeleton.Image Skeleton.Input Slider Statistic
      Statistic.Timer Switch TimePicker TimePicker.RangePicker`,
    data: `
      Anchor Breadcrumb Cascader.Panel Collapse Descriptions Listy Masonry Mentions
      Menu Segmented Select Steps Table.Column Tabs Tag.CheckableTagGroup Timeline
      Tour Tree Tree.DirectoryTree TreeSelect`,
    part: 'AutoComplete Cascader ColorPicker',
    scoped: 'Transfer',
  }),
}

module.exports = {
  CONTAINERS,
  NOT_CONTAINERS,
  isContainer: (lib, name) => CONTAINERS[lib].container.includes(name),
}
