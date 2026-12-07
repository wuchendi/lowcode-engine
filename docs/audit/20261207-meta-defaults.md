# Meta defaults that are not the library's

Before the settings pane stopped writing defaults, a selected node got the meta's
`defaultValue` of every unset prop. These are the props where that made a
difference, so where the `defaultValue` of the generated meta is wrong: the pane
shows a value the component does not have. Fix in `scripts/materials`
(`generate.cjs` `defaultOf` / `NO_DEFAULT`, or the recipes): drop the default or
give the library's. All package names are `@cdlab996/lowcode-<package>`.

How it was checked: the snippet of every component with defaults (react 123,
vue2 289, vue3 347 snippets, base elements included) was rendered by the preview's
renderer without and with its defaults, animations off, at rest and after a real
click on its first control; popups and modals also open. Compared: DOM,
attributes, computed styles of every element and its pseudo elements, canvas
pixels; twice, with what differs between two equal renders left out; then one
prop at a time. For Vue every default was also compared with the component's own
prop default. Canvas: subtask A's screenshots of the same snippets. Generated
code passes the same props to the same components (renderer and generator are
compared by the conformance suites); it was not run for this.

## 1. Visible: seen in the probe unless the row says otherwise

| package                | component           | prop                     | meta default   | library, when unset                                   | how it shows                                                                                          |
| ---------------------- | ------------------- | ------------------------ | -------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| materials-antd         | QRCode              | color                    | "#000"         | text color token, rgba(0,0,0,.88)                     | dark modules slightly lighter                                                                         |
| materials-antd-vue4    | AQRCode             | color                    | "#000"         | text color token, rgba(0,0,0,.88)                     | as above                                                                                              |
| materials-antd         | Watermark           | width                    | 120            | measured from the content                             | watermark tiles wider apart with the default (tile 272px -> 435px)                                    |
| materials-antd         | Watermark           | height                   | 64             | measured from the content                             | tile 272px -> 307px                                                                                   |
| materials-antd-vue4    | AWatermark          | width                    | 120            | measured from the content                             | tile 342px -> 440px (A missed it); height=64 shows no difference                                      |
| materials-element-plus | ElWatermark         | width                    | 120            | measured from the content                             | tile 396px -> 435px                                                                                   |
| materials-element-plus | ElWatermark         | height                   | 64             | measured from the content                             | tile 396px -> 431px                                                                                   |
| materials-antd         | AutoComplete        | defaultActiveFirstOption | true           | false (rc-select: mode is combobox)                   | opened list: the first option is highlighted with the default, none without (A missed it)             |
| materials-antd-vue1    | AModal              | width                    | "520" (string) | 520                                                   | open modal: "520" is no CSS width, so the modal filled the window; 520px wide now (better)            |
| materials-antd-vue4    | AModal              | width                    | "520" (string) | 520                                                   | as above                                                                                              |
| materials-antd-vue1    | ADropdownButton     | placement                | "bottomLeft"   | bottomRight                                           | open menu 32px further left with the default                                                          |
| materials-antd-vue1    | ATreeTreeNode       | isLeaf                   | false          | undefined: leaf if it has no children                 | a leaf showed an expand caret; none now (better)                                                      |
| materials-antd-vue1    | ATreeSelectTreeNode | isLeaf                   | false          | undefined: leaf if it has no children                 | as above, in the open list (A missed it)                                                              |
| materials-antd-vue1    | ATreeSelect         | dropdownMatchSelectWidth | true           | undefined: the list is at least as wide as the select | open list: exactly as wide as the select with the default, wrapping its texts                         |
| materials-antd-vue4    | ARow                | wrap                     | false          | true                                                  | columns over 24 wrap to a new line now; they did not (better). A missed it: the snippet fits one line |
| materials-antd-vue4    | ARow                | align, justify           | "top", "start" | not set                                               | flow-start instead of normal: columns of unequal height are stretched now, not aligned to the top     |
| materials-antd-vue4    | ADescriptionsItem   | span                     | 1              | fills the rest of the row (last item)                 | cell colspan 3 -> 1 with the default: shows in a bordered list                                        |
| materials-element-ui   | ElAlert             | center                   | true           | false                                                 | text centered with the default, left now (better: the docs say false)                                 |
| materials-element-ui   | ElMenu              | textColor                | "#303133"      | stylesheet, #909399 (horizontal)                      | items dark grey with the default, grey now                                                            |
| materials-element-ui   | ElMenu              | backgroundColor          | "#ffffff"      | transparent                                           | items white on a coloured page                                                                        |
| materials-element-ui   | ElMenu              | activeTextColor          | "#409EFF"      | stylesheet, #303133 (horizontal)                      | active item blue with the default, dark grey now                                                      |
| materials-element-ui   | ElSwitch            | inactiveColor            | "#C0CCDA"      | stylesheet, #DCDFE6                                   | off switch slightly lighter. Only this prop of the five flagged                                       |
| materials-element-plus | ElRate              | voidColor                | "#c6d1de"      | theme color, rgb(205,208,214)                         | empty stars slightly greyer                                                                           |
| materials-element-plus | ElSkeleton          | loading                  | false          | true                                                  | the skeleton vanished with the default; it is drawn now (better)                                      |
| materials-vant2        | VanCalendar         | rowHeight                | "64"           | not set                                               | selected day: 64px instead of 54px square                                                             |
| materials-vant4        | VanCalendar         | rowHeight                | "64"           | not set                                               | as above                                                                                              |
| materials-vant2        | VanGrid             | gutter                   | "0"            | not set ("0" is truthy)                               | grid draws its outer hairline and collapsed cell borders now; every cell had its own                  |
| materials-vant4        | VanGrid             | gutter                   | "0"            | not set                                               | as above                                                                                              |
| materials-vant2        | VanPasswordInput    | gutter                   | "0"            | not set                                               | one joined box with dividers now; separate borderless cells with the default                          |
| materials-vant4        | VanPasswordInput    | gutter                   | "0"            | not set                                               | as above                                                                                              |
| materials-vant2        | VanImage            | radius                   | "0"            | not set                                               | overflow: hidden with the default; nothing else. Shows if the image exceeds the box                   |
| materials-vant4        | VanImage            | radius                   | "0"            | not set                                               | as above                                                                                              |
| materials-vant2        | VanLoading          | color                    | "#c9c9c9"      | #c8c9cc                                               | spinner color, barely visible                                                                         |
| materials-vant2        | VanLoading          | textColor                | "#c9c9c9"      | #969799                                               | text darker now                                                                                       |
| materials-vant4        | VanLoading          | color                    | "#c9c9c9"      | #c8c9cc                                               | as above                                                                                              |
| materials-vant4        | VanLoading          | textColor                | "#c9c9c9"      | #969799                                               | as above                                                                                              |
| materials-vant2        | VanNoticeBar        | color                    | "#f60"         | #ed6a0c                                               | text slightly darker now                                                                              |
| materials-vant2        | VanNoticeBar        | background               | "#fff7cc"      | #fffbe8                                               | background slightly paler now                                                                         |
| materials-vant2        | VanProgress         | trackColor               | "#e5e5e5"      | #ebedf0                                               | track slightly paler                                                                                  |
| materials-vant4        | VanProgress         | trackColor               | "#e5e5e5"      | #ebedf0                                               | as above                                                                                              |
| materials-vant2        | VanSearch           | background               | "#f2f2f2"      | white                                                 | bar white now, grey with the default                                                                  |
| materials-vant4        | VanSearch           | background               | "#f2f2f2"      | white                                                 | as above                                                                                              |
| materials-vant2        | VanSlider           | inactiveColor            | "#e5e5e5"      | #ebedf0                                               | track slightly paler                                                                                  |
| materials-vant4        | VanSlider           | inactiveColor            | "#e5e5e5"      | #ebedf0                                               | as above                                                                                              |
| materials-vant2        | VanSteps            | inactiveColor            | "#969799"      | text #969799, lines #ebedf0                           | lines between steps pale now, dark grey with the default                                              |
| materials-vant4        | VanSteps            | inactiveColor            | "#969799"      | text #969799, lines #ebedf0                           | as above                                                                                              |
| materials-vant2        | VanTabbar           | inactiveColor            | "#7d7e80"      | #646566                                               | inactive items darker now                                                                             |
| materials-vant4        | VanTabbar           | inactiveColor            | "#7d7e80"      | #323233                                               | inactive items darker now                                                                             |
| materials-vant2        | VanDialog           | cancelButtonColor        | "black"        | #323233                                               | open dialog: cancel text, barely visible                                                              |
| materials-vant4        | VanDialog           | confirmButtonColor       | "#ee0a24"      | primary, #1989fa                                      | open dialog: confirm text blue now, red with the default (A could not see it)                         |
| materials-vant4        | VanCheckboxGroup    | max                      | "0"            | no limit ("0" is truthy)                              | every unchecked box was disabled; usable now (better)                                                 |
| materials-vant4        | VanSkeletonImage    | imageSize                | "32px"         | 96px                                                  | 96px block now, 32px with the default                                                                 |
| materials-vant4        | VanSkeletonImage    | imageShape               | "round"        | square                                                | square now, rounded with the default                                                                  |
| materials-vant4        | VanWatermark        | fullPage                 | false          | true                                                  | unset it is fixed over the whole page; with the default absolute in its parent (A missed it)          |

## 2. Behaviour or state the snippet does not show: from the library's source or prop defaults, not seen

| package                                                  | component                            | prop                | meta default     | library, when unset           | how it shows                                                                                    |
| -------------------------------------------------------- | ------------------------------------ | ------------------- | ---------------- | ----------------------------- | ----------------------------------------------------------------------------------------------- |
| materials-antd-vue4                                      | ADropdownButton                      | placement           | "bottomLeft"     | bottomRight                   | as in antd-vue1, but the menu of the snippet did not differ                                     |
| materials-vant2                                          | VanCheckboxGroup                     | max                 | "0"              | no limit                      | `parent.max && value.length >= parent.max`: with "0" no box can be checked (read in the source) |
| materials-antd-vue1                                      | AAutoComplete                        | filterOption        | true             | false                         | typing filters the options with the default, not without                                        |
| materials-antd-vue4                                      | AAutoComplete                        | filterOption        | true             | false                         | as above                                                                                        |
| materials-antd-vue1                                      | ATable                               | indentSize          | 15               | 20                            | indent of nested rows                                                                           |
| materials-element-ui                                     | ElTree                               | indent              | 16               | 18                            | indent of expanded nodes                                                                        |
| materials-antd-vue1                                      | ATooltip                             | mouseEnterDelay     | 0                | 0.1                           | tooltip opens 0.1s later                                                                        |
| materials-antd-vue1                                      | AMenu                                | subMenuOpenDelay    | 0                | 0.1                           | submenu opens 0.1s later                                                                        |
| materials-antd                                           | Menu                                 | subMenuOpenDelay    | 0                | 0.1                           | as above                                                                                        |
| materials-antd-vue1                                      | ATree                                | autoExpandParent    | true             | false                         | only with `expandedKeys`: parents are not expanded after the first render                       |
| materials-antd, materials-antd-vue1, materials-antd-vue4 | Descriptions / ADescriptions         | column              | 3                | responsive: 3, 2 (sm), 1 (xs) | fewer columns on a narrow window now                                                            |
| materials-element-plus                                   | ElTableColumn                        | headerAlign         | "left"           | follows `align`               | with `align` set, the header follows it now (better)                                            |
| materials-antd, materials-antd-vue1, materials-antd-vue4 | Modal, Drawer (+ react Tour)         | zIndex              | 1000 (Tour 1001) | made up by the nesting        | a dialog opened from another one stacks above it                                                |
| materials-antd-vue1, materials-antd-vue4                 | AUpload (+ antd-vue1 AUploadDragger) | supportServerRender | false            | true                          | nothing in the browser                                                                          |
| materials-vant2                                          | VanDropdownMenu, VanIndexBar         | zIndex              | "10", "1"        | 10, 1 (numbers)               | the library adds 1 to the string: "101"-like z-index with the default (110, 11)                 |
| materials-element-plus                                   | ElRate                               | disabledVoidColor   | "#eff2f7"        | theme color                   | only when disabled                                                                              |

## A's list

Confirmed: every entry not struck here. Corrected: ElSwitch is `inactiveColor` only.
Struck: VanAddressEdit (vue3; no difference, all defaults together either),
VanPasswordInput `focused` (vue3; the blinking cursor), ElSwitch `disabled`,
`width`, `activeColor`, `validateEvent`.

## Different in the DOM, not to the eye (no action)

vue2: ElCol push/pull (position: relative), AProgress successPercent (a success
bar of no width), ElInput rows (an attribute of an `input`), VanTabs color and
VanCascader activeColor (the color of a border that is not drawn).
vue3: ASwitch loading/size, ACascader and ATreeSelect size, ElSelectV2
autocomplete, ElDatePicker(Panel) disabled, ElDescriptionsItem rowspan (stray or
equivalent attributes), ATreeNode selectable (aria-selected), VanCircle color,
VanTabs color, VanCascader activeColor; ElPopover appendTo and VanToast teleport
(another place in the body).

## Parents

A written default also hid what a parent or ConfigProvider sets (`size`,
`variant`, `colon`, `labelAlign`, `validateTrigger`, `iconSize`, ... of items in
Form, Avatar.Group, VanForm, VanCheckboxGroup, ...). Unset props follow the
parent now. Not listed prop by prop.

## Worse without the defaults

None: no inserted snippet is empty, broken or invisible without them that was not
with them. Better without: AModal (both), ElSkeleton, VanCheckboxGroup (both),
ATreeTreeNode, ATreeSelectTreeNode, ARow (vue3).

## Not verified

- What shows only after more than one click, on hover, on typing, or in another
  state than the snippet's (disabled, loading, errors): section 2 lists what the
  Vue prop defaults and a reading of antd's list of defaults gave; antd (React)
  has no prop defaults to compare with mechanically.
- The time columns of open time pickers (ATimePicker vue2, ElTimePicker) and the
  open Tour (react) do not draw the same twice: what changes by itself was left
  out. VanSku (the same) and the components drawn only after scrolling (ElBacktop,
  ABackTop, FloatButton.BackTop) have the library's own defaults in their metas.
