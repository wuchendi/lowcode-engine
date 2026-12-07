// Snippet schemas: what a component looks like when dropped into the canvas.
const PREFIX = {
  'element-ui': 'El',
  'element-plus': 'El',
  vant2: 'Van',
  vant4: 'Van',
  antd1: 'A',
  antd4: 'A',
}
/**
 * Containers the canvas puts no placeholder into when they are empty: they
 * take every child for data, or show something else without children.
 */
exports.NO_PLACEHOLDER = {
  antd1: {
    AList: 'the placeholder replaces the items of its dataSource',
    AMenu: 'throws on the placeholder',
    AMenuItemGroup: 'its menu throws on the placeholder',
    AMenuSubMenu: 'its menu throws on the placeholder',
    ASelect: 'throws on the placeholder',
    ASelectOptGroup: 'its select throws on the placeholder',
  },
  antd4: {
    AList: 'the placeholder replaces the items of its dataSource',
    ASteps: 'shows the placeholder after its items',
    ATree: 'recurses endlessly into the placeholder',
    ATreeSelect: 'recurses endlessly into the placeholder',
  },
  'element-ui': {
    ElPopover: 'the placeholder replaces its content',
  },
  'element-plus': {
    ElAvatarGroup: 'takes the placeholder apart, only its text shows',
    ElCheckboxGroup: 'the placeholder replaces its options',
    ElPopover: 'the placeholder replaces its content',
    ElRadioGroup: 'the placeholder replaces its options',
    ElTimeline: 'takes the placeholder apart, only its text shows',
    ElTourStep: 'the placeholder replaces its description',
  },
  vant2: {
    VanCell: 'the placeholder replaces its value',
    VanDialog: 'the placeholder replaces its message',
    VanGridItem: 'the placeholder replaces its icon and text',
    VanNotify: 'the placeholder replaces its message',
    VanPopover: 'the placeholder replaces its actions',
    VanSkeleton: 'has no size before it has rows',
    VanUploader: 'the placeholder replaces its upload area',
  },
  vant4: {
    VanCell: 'the placeholder replaces its value',
    VanDialog: 'the placeholder replaces its message',
    VanGridItem: 'the placeholder replaces its icon and text',
    VanNotify: 'the placeholder replaces its message',
    VanPopover: 'the placeholder replaces its actions',
    VanSkeleton: 'has no size before it has rows',
    VanUploader: 'the placeholder replaces its upload area',
  },
}

const TEXTUAL =
  /^(Alert|Avatar|Button|Link|Tag|Text|Radio|Checkbox|RadioButton|CheckboxButton|BreadcrumbItem|DropdownItem|MenuItem|Divider|TimelineItem|TypographyText|TypographyTitle|TypographyParagraph|TypographyLink|Title|Paragraph|Badge)$/

/** Ant Design Vue: the header is dark. */
const LAYOUT = {
  LayoutHeader: { style: { color: '#fff' } },
  LayoutContent: { style: { minHeight: '120px', padding: '24px 50px' } },
}
const DRAGGER_ICON = { fontSize: '48px', color: '#1677ff' }
const DRAGGER_TEXT = '点击或拖拽文件到此区域上传'

const box = (children, style) => ({
  componentName: 'div',
  props: style ? { style } : {},
  children,
})
const PANE = { height: '120px', padding: '16px' }
const SLIDES = [
  ['1', '#99a9bf'],
  ['2', '#d3dce6'],
].map(([text, background]) => box(text, { height: '150px', background }))

/** Snippets of the libraries of one family. */
const ANTD_VUE = {
  Tree: () => ({ props: { treeData: TREE, defaultExpandAll: true } }),
  Descriptions: (node) => ({
    props: { title: '描述列表' },
    children: [
      node('DescriptionsItem', { label: '名称' }, '内容'),
      node('DescriptionsItem', { label: '状态' }, '正常'),
    ],
  }),
  DescriptionsItem: () => ({ props: { label: '名称' }, children: '内容' }),
  Upload: (node) => ({ children: [node('Button', {}, '点击上传')] }),
  Comment: () => ({
    props: { author: '张三', content: '这是一条评论', datetime: '刚刚' },
  }),
  PageHeader: () => ({ props: { title: '页面标题', subTitle: '副标题' } }),
  InputGroup: (node) => ({
    props: { compact: true },
    children: [
      node('Input', { style: { width: '50%' } }),
      node('Input', { style: { width: '50%' } }),
    ],
  }),
  // the slides take the style of their root
  Carousel: () => ({ children: SLIDES.map((slide) => box([slide])) }),
  FormItem: (node) => ({
    props: { label: '名称' },
    children: [node('Input', {})],
  }),
  CardMeta: () => ({ props: { title: '标题', description: '描述' } }),
  ListItemMeta: () => ({ props: { title: '标题', description: '描述' } }),
  ListItem: () => ({ children: [box('列表项')] }),
  CollapsePanel: () => ({ props: { header: '面板' }, children: '内容' }),
  TableColumn: () => ({ props: { title: '列', dataIndex: 'name' } }),
}
const ELEMENT = {
  Descriptions: ANTD_VUE.Descriptions,
  DescriptionsItem: ANTD_VUE.DescriptionsItem,
  FormItem: ANTD_VUE.FormItem,
  Upload: ANTD_VUE.Upload,
  Step: () => ({ props: { title: '步骤' } }),
  TableColumn: () => ({ props: { prop: 'name', label: '列' } }),
  DropdownMenu: (node) => ({
    children: [
      node('DropdownItem', {}, '菜单一'),
      node('DropdownItem', {}, '菜单二'),
    ],
  }),
}
const VANT = {
  Field: () => ({ props: { label: '名称', placeholder: '请输入' } }),
  IndexBar: (node) => ({
    children: ['A', 'B'].flatMap((index) => [
      node('IndexAnchor', { index }),
      node('Cell', { title: '文本' }),
    ]),
  }),
  Skeleton: () => ({ props: { title: true, row: 3 } }),
  Step: () => ({ children: '步骤' }),
  SwipeItem: () => ({ children: [SLIDES[0]] }),
  TabbarItem: () => ({ props: { icon: 'home-o' }, children: '标签' }),
}
const CONTACTS = [
  { id: '1', name: '张三', tel: '13000000000', isDefault: true },
]

/** Snippets of one library, where the components of the same name differ. */
const SNIPPETS = {
  antd1: {
    ...ANTD_VUE,
    TreeDirectoryTree: ANTD_VUE.Tree,
    Anchor: (node) => ({
      props: { affix: false },
      children: [
        node('AnchorLink', { href: '#a', title: '锚点一' }),
        node('AnchorLink', { href: '#b', title: '锚点二' }),
      ],
    }),
    FormModel: (node) => ({
      children: [node('FormModelItem', { label: '名称' }, [node('Input', {})])],
    }),
    StepsStep: () => ({ props: { title: '步骤' } }),
  },
  antd4: {
    ...ANTD_VUE,
    DirectoryTree: ANTD_VUE.Tree,
    Anchor: () => ({
      props: {
        affix: false,
        items: [
          { key: '1', href: '#a', title: '锚点一' },
          { key: '2', href: '#b', title: '锚点二' },
        ],
      },
    }),
    AvatarGroup: (node) => ({
      children: [node('Avatar', {}, 'A'), node('Avatar', {}, 'B')],
    }),
    BadgeRibbon: (node) => ({
      props: { text: '标签' },
      children: [node('Card', { title: '卡片' }, [box('卡片内容')])],
    }),
    Flex: (node) => ({
      props: { gap: 'small' },
      children: [node('Button', {}, '按钮一'), node('Button', {}, '按钮二')],
    }),
    Compact: (node) => ({
      children: [
        node('Input', {}),
        node('Button', { type: 'primary' }, '提交'),
      ],
    }),
    FloatButtonGroup: (node) => ({
      children: [node('FloatButton', {}), node('FloatButton', {})],
    }),
    Step: () => ({ props: { title: '步骤' } }),
    Watermark: () => ({
      props: { content: '水印' },
      children: [box('内容', PANE)],
    }),
  },
  'element-plus': {
    ...ELEMENT,
    Autocomplete: () => ({
      props: { fetchSuggestions: [{ value: '选项一' }, { value: '选项二' }] },
    }),
    AvatarGroup: (node) => ({
      children: [node('Avatar', {}, 'A'), node('Avatar', {}, 'B')],
    }),
    Pagination: () => ({ props: { total: 50 } }),
    Segmented: () => ({
      props: { modelValue: '选项一', options: ['选项一', '选项二'] },
    }),
    Splitter: (node) => ({
      props: { style: { height: '120px' } },
      children: [
        node('SplitterPanel', {}, '面板一'),
        node('SplitterPanel', {}, '面板二'),
      ],
    }),
    Watermark: () => ({
      props: { content: '水印' },
      children: [box('内容', PANE)],
    }),
  },
  'element-ui': {
    ...ELEMENT,
    Aside: () => ({ children: 'Aside' }),
    Header: () => ({ children: 'Header' }),
    Footer: () => ({ children: 'Footer' }),
    CollapseItem: () => ({ props: { title: '面板' }, children: '内容' }),
    Statistic: () => ({ props: { title: '用户数', value: 1128 } }),
    // it finds a header among its children by the tag `el-header` only
    Container: (node) => ({
      props: { direction: 'vertical' },
      children: [
        node('Header', {}, 'Header'),
        node('Main', {}, 'Main'),
        node('Footer', {}, 'Footer'),
      ],
    }),
    Main: () => ({ props: {}, children: 'Main' }),
    Icon: () => ({ props: { name: 'star-on', style: { fontSize: '24px' } } }),
    Scrollbar: () => ({
      props: { style: { height: '120px' } },
      children: ['一', '二', '三', '四', '五', '六'].map((n) => ({
        componentName: 'div',
        props: { style: { lineHeight: '36px' } },
        children: `内容${n}`,
      })),
    }),
    TimeSelect: () => ({
      props: {
        placeholder: '选择时间',
        pickerOptions: { start: '09:00', step: '00:30', end: '18:00' },
      },
    }),
    ButtonGroup: (node) => ({
      children: [
        node('Button', { type: 'primary' }, '上一页'),
        node('Button', { type: 'primary' }, '下一页'),
      ],
    }),
  },
  vant4: {
    ...VANT,
    ConfigProvider: (node) => ({
      children: [node('Button', { text: '按钮' })],
    }),
    ContactList: () => ({ props: { modelValue: '1', list: CONTACTS } }),
    Highlight: () => ({
      props: { keywords: '高亮', sourceString: '这是一段高亮文本' },
    }),
    TextEllipsis: () => ({
      props: {
        content:
          '这是一段很长的文本，超出一行的部分会省略，点击可以展开全部内容',
        expandText: '展开',
        collapseText: '收起',
      },
    }),
  },
  vant2: {
    ...VANT,
    Card: () => ({
      props: { title: '商品名称', desc: '描述信息', price: '2.00', num: 2 },
    }),
    Dialog: () => ({
      props: { title: '标题', showCancelButton: true },
      children: [
        {
          componentName: 'div',
          props: { style: { padding: '16px 24px', textAlign: 'center' } },
          children: '弹出框内容',
        },
      ],
    }),
    ImagePreview: () => ({
      props: { images: ['https://img01.yzcdn.cn/vant/cat.jpeg'] },
    }),
    Notify: () => ({
      props: { 'v-model': true, type: 'primary' },
      children: '消息提示',
    }),
  },
}

exports.snippet = (lib, spec, specs) => {
  const P = PREFIX[lib]
  const base = spec.componentName.slice(P.length)
  const has = (name) => specs.has(P + name)
  const propNames = new Set(spec.props.map((p) => p.name))
  const node = (name, props = {}, children) =>
    has(name)
      ? {
          componentName: P + name,
          props,
          ...(children !== undefined ? { children } : {}),
        }
      : null
  const list = (...nodes) => nodes.filter(Boolean)
  const short = spec.title.split(/\s+/)[0]
  const vue3 = /plus|vant4|antd4/.test(lib)
  const antd = lib.startsWith('antd')
  const vant = lib.startsWith('vant')

  const own = SNIPPETS[lib]?.[base]
  if (own) return own(node)
  switch (base) {
    case 'Select':
      return antd
        ? {
            props: {
              style: { width: '200px' },
              options: [
                { value: 'a', label: '选项一' },
                { value: 'b', label: '选项二' },
              ],
            },
          }
        : {
            props: { style: { width: '200px' } },
            children: list(
              node('Option', { label: '选项一', value: 'a' }),
              node('Option', { label: '选项二', value: 'b' }),
            ),
          }
    case 'Tabs':
      if (vant)
        return {
          children: list(
            node('Tab', { title: '标签一' }, [
              { componentName: 'div', props: {}, children: '内容一' },
            ]),
            node('Tab', { title: '标签二' }, [
              { componentName: 'div', props: {}, children: '内容二' },
            ]),
          ),
        }
      if (antd)
        return {
          children: list(
            node(
              has('TabsTabPane') ? 'TabsTabPane' : 'TabPane',
              { tab: '标签一', key: '1' },
              '内容一',
            ),
            node(
              has('TabsTabPane') ? 'TabsTabPane' : 'TabPane',
              { tab: '标签二', key: '2' },
              '内容二',
            ),
          ),
        }
      return {
        // without one it shows none of them
        props: { [vue3 ? 'modelValue' : 'value']: 'first' },
        children: list(
          node('TabPane', { label: '标签一', name: 'first' }, '内容一'),
          node('TabPane', { label: '标签二', name: 'second' }, '内容二'),
        ),
      }
    case 'Steps':
      if (vant)
        return {
          props: { active: 1 },
          children: list(
            node('Step', {}, '步骤一'),
            node('Step', {}, '步骤二'),
            node('Step', {}, '步骤三'),
          ),
        }
      return {
        props: antd ? { current: 1 } : { active: 1 },
        children: list(
          node(has('StepsStep') ? 'StepsStep' : 'Step', { title: '步骤一' }),
          node(has('StepsStep') ? 'StepsStep' : 'Step', { title: '步骤二' }),
          node(has('StepsStep') ? 'StepsStep' : 'Step', { title: '步骤三' }),
        ),
      }
    case 'Menu':
      return {
        props: { mode: 'horizontal' },
        children: list(
          node('MenuItem', antd ? { key: '1' } : { index: '1' }, '菜单一'),
          node('MenuItem', antd ? { key: '2' } : { index: '2' }, '菜单二'),
        ),
      }
    case 'Row':
      return {
        children: list(
          node('Col', { span: 12 }, [
            { componentName: 'div', props: {}, children: 'col-12' },
          ]),
          node('Col', { span: 12 }, [
            { componentName: 'div', props: {}, children: 'col-12' },
          ]),
        ),
      }
    case 'Form': {
      if (vant)
        return {
          children: list(
            node('Field', { label: '名称', placeholder: '请输入' }),
          ),
        }
      const item = has('FormItem')
        ? 'FormItem'
        : has('FormModelItem')
          ? 'FormModelItem'
          : null
      const input = node('Input', {})
      return item
        ? {
            props: {
              labelWidth: lib.startsWith('element') ? '80px' : undefined,
            },
            children: list(node(item, { label: '名称' }, list(input))),
          }
        : {}
    }
    case 'Collapse':
      return {
        props: vant ? (vue3 ? { modelValue: [] } : { value: [] }) : {},
        children: list(
          node(
            has('CollapseItem') ? 'CollapseItem' : 'CollapsePanel',
            antd
              ? { header: '面板一', key: '1' }
              : { title: '面板一', name: '1' },
            '内容一',
          ),
          node(
            has('CollapseItem') ? 'CollapseItem' : 'CollapsePanel',
            antd
              ? { header: '面板二', key: '2' }
              : { title: '面板二', name: '2' },
            '内容二',
          ),
        ),
      }
    case 'Timeline':
      return {
        children: list(
          node('TimelineItem', {}, '事件一'),
          node('TimelineItem', {}, '事件二'),
        ),
      }
    case 'Carousel':
    case 'Swipe':
      return {
        props: base === 'Carousel' && !antd ? { height: '150px' } : {},
        children: list(
          node(base === 'Swipe' ? 'SwipeItem' : 'CarouselItem', {}, [
            {
              componentName: 'div',
              props: { style: { height: '150px', background: '#99a9bf' } },
              children: '1',
            },
          ]),
          node(base === 'Swipe' ? 'SwipeItem' : 'CarouselItem', {}, [
            {
              componentName: 'div',
              props: { style: { height: '150px', background: '#d3dce6' } },
              children: '2',
            },
          ]),
        ),
      }
    case 'Breadcrumb':
      return {
        children: list(
          node('BreadcrumbItem', {}, '首页'),
          node('BreadcrumbItem', {}, '当前页'),
        ),
      }
    case 'Dropdown': {
      if (antd)
        return {
          props: {
            overlay: {
              type: 'JSSlot',
              value: list(
                node(
                  'Menu',
                  {},
                  list(
                    node('MenuItem', { key: '1' }, '菜单一'),
                    node('MenuItem', { key: '2' }, '菜单二'),
                  ),
                ),
              ),
            },
          },
          children: list(node('Button', {}, '下拉菜单')),
        }
      if (lib.startsWith('element'))
        return {
          props: {
            dropdown: {
              type: 'JSSlot',
              value: list(
                node(
                  'DropdownMenu',
                  {},
                  list(
                    node('DropdownItem', {}, '菜单一'),
                    node('DropdownItem', {}, '菜单二'),
                  ),
                ),
              ),
            },
          },
          children: list(node('Button', {}, '下拉菜单')),
        }
      return {}
    }
    case 'Popover':
    case 'Popconfirm':
    case 'Tooltip':
      if (lib === 'element-ui' && base !== 'Tooltip')
        return {
          props: {
            title: '标题',
            content: '内容',
            reference: {
              type: 'JSSlot',
              value: list(node('Button', {}, short)),
            },
          },
        }
      if (lib === 'element-plus' && base !== 'Tooltip')
        return {
          props: {
            title: '标题',
            content: '内容',
            reference: {
              type: 'JSSlot',
              value: list(node('Button', {}, short)),
            },
          },
        }
      if (vant)
        return {
          props: {
            reference: {
              type: 'JSSlot',
              value: list(node('Button', {}, short)),
            },
            actions: [{ text: '选项一' }, { text: '选项二' }],
          },
        }
      return {
        props: { title: '标题', content: '内容' },
        children: list(node('Button', {}, short)),
      }
    case 'Tour':
      return { props: { steps: [], open: false } }
    case 'FloatButton.BackTop':
      // shown before any scroll
      return { props: { visibilityHeight: 0 } }
    case 'ImagePreviewGroup':
      return {
        children: list(
          node('Image', {
            width: 80,
            src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
          }),
          node('Image', {
            width: 80,
            src: 'https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg',
          }),
        ),
      }
    case 'Sku':
      return {
        props: {
          show: false,
          sku: {
            tree: [],
            list: [],
            price: '1.00',
            stock_num: 100,
            none_sku: true,
            hide_stock: false,
          },
          goods: { picture: 'https://img01.yzcdn.cn/vant/cat.jpeg' },
          goodsId: '1',
        },
      }
    case 'Mentions':
    case 'AutoComplete':
      return antd
        ? {
            props: {
              style: { width: '200px' },
              options: [
                { value: 'a', label: '选项一' },
                { value: 'b', label: '选项二' },
              ],
            },
          }
        : {}
    case 'Alert':
      return antd
        ? { props: { message: '提示信息', type: 'info' } }
        : { props: { title: '提示信息', type: 'info' }, children: '说明文字' }
    case 'Icon':
      return antd
        ? vue3
          ? { props: { type: 'SmileOutlined', style: { fontSize: '24px' } } }
          : { props: { type: 'smile' } }
        : vant
          ? { props: { name: 'chat-o', size: '24px' } }
          : {
              props: { size: 24 },
              children: list(node('SvgIcon', { name: 'StarFilled' })),
            }
    case 'Badge':
      return antd
        ? { props: { count: 5 }, children: list(node('Button', {}, '消息')) }
        : vant
          ? {
              props: { content: '5' },
              children: list(node('Button', { text: '消息' })),
            }
          : { props: { value: 5 }, children: list(node('Button', {}, '消息')) }
    case 'ConfigProvider':
    case 'LocaleProvider':
      if (!antd) break
      // without an element of its own; the one of Vue 2 renders its first child
      return {
        children: [
          {
            componentName: 'div',
            props: {},
            children: list(node('Button', {}, '按钮')),
          },
        ],
      }
    case 'Affix':
    case 'Sticky':
      return { children: list(node('Button', {}, short)) }
    case 'Space':
      return {
        children: list(
          node('Button', {}, '按钮一'),
          node('Button', {}, '按钮二'),
        ),
      }
    case 'Card':
      return {
        props: antd || !vant ? { title: '卡片标题' } : {},
        children: list({
          componentName: 'div',
          props: {},
          children: '卡片内容',
        }),
      }
    case 'Layout':
      return antd
        ? {
            children: list(
              node('LayoutHeader', LAYOUT.LayoutHeader, 'Header'),
              node('LayoutContent', LAYOUT.LayoutContent, 'Content'),
              node('LayoutFooter', {}, 'Footer'),
            ),
          }
        : {}
    case 'LayoutHeader':
    case 'LayoutContent':
    case 'LayoutFooter':
      return { props: LAYOUT[base] ?? {}, children: base.slice(6) }
    case 'ButtonGroup':
      if (!antd) break
      return {
        children: list(
          node('Button', {}, '按钮一'),
          node('Button', {}, '按钮二'),
        ),
      }
    case 'CardGrid':
      return { props: { style: { width: '50%' } }, children: '内容' }
    case 'AnchorLink':
      if (!antd) break
      return { props: { href: '#anchor', title: '锚点' } }
    case 'FormModelItem':
      return { props: { label: '名称' }, children: list(node('Input', {})) }
    case 'CheckableTag':
    case 'TagCheckableTag':
      return { props: { checked: true }, children: '标签' }
    case 'TypographyLink':
      return {
        props: { href: 'https://antdv.com', target: '_blank' },
        children: '链接',
      }
    case 'UploadDragger':
      return {
        children: list(
          node('Icon', {
            type: vue3 ? 'InboxOutlined' : 'inbox',
            style: DRAGGER_ICON,
          }),
          { componentName: 'div', props: {}, children: DRAGGER_TEXT },
        ),
      }
    case 'Container':
      return {
        children: list(
          node('Header', {}, 'Header'),
          node('Main', {}, 'Main'),
          node('Footer', {}, 'Footer'),
        ),
      }
    case 'Calendar':
      return vant
        ? {
            props: {
              poppable: false,
              showConfirm: false,
              style: { height: '400px' },
            },
          }
        : {}
    case 'GoodsAction':
    case 'ActionBar':
      return {
        children: list(
          node(base === 'ActionBar' ? 'ActionBarIcon' : 'GoodsActionIcon', {
            icon: 'chat-o',
            text: '客服',
          }),
          node(base === 'ActionBar' ? 'ActionBarButton' : 'GoodsActionButton', {
            type: 'danger',
            text: '立即购买',
          }),
        ),
      }
    case 'RadioGroup':
      return {
        props: vue3
          ? antd
            ? { value: 'a' }
            : { modelValue: 'a' }
          : { value: 'a' },
        children: list(
          node(
            'Radio',
            antd || vant ? { value: 'a' } : { label: 'a' },
            '选项一',
          ),
          node(
            'Radio',
            antd || vant ? { value: 'b' } : { label: 'b' },
            '选项二',
          ),
        ),
      }
    case 'CheckboxGroup':
      return {
        props: vue3
          ? antd
            ? { value: [] }
            : { modelValue: [] }
          : { value: [] },
        children: list(
          node(
            'Checkbox',
            antd || vant
              ? vant
                ? { name: 'a' }
                : { value: 'a' }
              : { label: 'a' },
            '选项一',
          ),
          node(
            'Checkbox',
            antd || vant
              ? vant
                ? { name: 'b' }
                : { value: 'b' }
              : { label: 'b' },
            '选项二',
          ),
        ),
      }
    case 'Table':
      if (lib.startsWith('element')) {
        return {
          props: {
            data: [
              { name: '张三', age: 18 },
              { name: '李四', age: 20 },
            ],
          },
          children: list(
            node('TableColumn', { prop: 'name', label: '姓名' }),
            node('TableColumn', { prop: 'age', label: '年龄' }),
          ),
        }
      }
      if (antd)
        return {
          props: {
            columns: [
              { title: '姓名', dataIndex: 'name' },
              { title: '年龄', dataIndex: 'age' },
            ],
            dataSource: [
              { key: '1', name: '张三', age: 18 },
              { key: '2', name: '李四', age: 20 },
            ],
          },
        }
      return {}
    case 'Tabbar':
      return {
        children: list(
          node('TabbarItem', { icon: 'home-o' }, '首页'),
          node('TabbarItem', { icon: 'user-o' }, '我的'),
        ),
      }
    case 'Grid':
      return {
        children: list(
          node('GridItem', { icon: 'photo-o', text: '文字' }),
          node('GridItem', { icon: 'photo-o', text: '文字' }),
          node('GridItem', { icon: 'photo-o', text: '文字' }),
        ),
      }
    case 'CellGroup':
      return {
        children: list(
          node('Cell', { title: '单元格', value: '内容' }),
          node('Cell', { title: '单元格', value: '内容' }),
        ),
      }
    case 'Sidebar':
      return {
        children: list(
          node('SidebarItem', { title: '标签一' }),
          node('SidebarItem', { title: '标签二' }),
        ),
      }
    case 'DropdownMenu':
      return {
        children: list(
          node('DropdownItem', {
            title: '筛选',
            options: [
              { text: '全部', value: 0 },
              { text: '新款', value: 1 },
            ],
          }),
        ),
      }
    case 'Option':
    case 'SelectOption':
    case 'AutoCompleteOption':
    case 'MentionsOption':
      return antd
        ? { props: { value: 'option' }, children: '选项' }
        : { props: { label: '选项', value: 'option' } }
    case 'TabPane':
    case 'TabsTabPane':
      return {
        props: antd ? { tab: '标签' } : { label: '标签' },
        children: '内容',
      }
    case 'RadioButton':
      if (lib === 'antd1') return { props: { value: 'c' }, children: '选项三' }
      break
    case 'Tab':
      return {
        props: { title: '标签' },
        children: [{ componentName: 'div', props: {}, children: '内容' }],
      }
    case 'Col':
      return {
        props: { span: 12 },
        children: [{ componentName: 'div', props: {}, children: 'col' }],
      }
    case 'Image':
      return {
        props: {
          src: 'https://img01.yzcdn.cn/vant/cat.jpeg',
          ...(vant
            ? { width: '100px', height: '100px' }
            : { style: { width: '100px', height: '100px' } }),
        },
      }
    case 'Avatar':
      return { children: 'U' }
    case 'Input':
    case 'InputNumber':
    case 'DatePicker':
    case 'TimePicker':
    case 'Cascader':
    case 'Autocomplete':
    case 'AutoComplete':
    case 'ColorPicker':
    case 'Slider':
    case 'TreeSelect':
      return lib.startsWith('element') || antd
        ? { props: base === 'Slider' ? { style: { width: '200px' } } : {} }
        : {}
    default:
      break
  }
  const stringy = (name) => {
    const setter = spec.props.find((p) => p.name === name)?.setter
    const list = [setter]
      .flat()
      .map((x) => (typeof x === 'string' ? x : x?.componentName))
    return list.some((x) =>
      /StringSetter|RadioGroupSetter|SelectSetter/.test(x),
    )
  }
  if (propNames.has('text') && stringy('text'))
    return { props: { text: short } }
  if (propNames.has('title') && stringy('title') && !spec.defaultSlot && vant)
    return { props: { title: short } }
  if (TEXTUAL.test(base) && !stringy('text'))
    return { props: {}, children: short }
  if (spec.defaultSlot) return { props: {}, children: short }
  return { props: {} }
}

void 0

// ---------- React (antd 6) ----------
// Lists render from `items` / `options` data, texts from string children.

const OPTIONS = [
  { label: '选项一', value: 'a' },
  { label: '选项二', value: 'b' },
]
const TREE = [
  {
    title: '节点一',
    value: '1',
    key: '1',
    children: [{ title: '子节点', value: '1-1', key: '1-1' }],
  },
  { title: '节点二', value: '2', key: '2' },
]

exports.reactSnippet = (spec, specs) => {
  const node = (componentName, props = {}, children) =>
    specs.has(componentName)
      ? {
          componentName,
          props,
          ...(children !== undefined ? { children } : {}),
        }
      : null
  const list = (...nodes) => nodes.filter(Boolean)
  const text = (children, props = {}) => ({ props, children })
  switch (spec.componentName) {
    case 'Button':
      return text('按钮', { type: 'primary' })
    case 'Icon':
      return { props: { type: 'SmileOutlined', style: { fontSize: '24px' } } }
    case 'Typography.Link':
      return text('链接', { href: 'https://ant.design', target: '_blank' })
    case 'Typography.Text':
      return text('文本')
    case 'Typography.Title':
      return text('标题', { level: 4 })
    case 'Typography.Paragraph':
      return text('段落文本')
    case 'Checkbox':
    case 'Radio':
    case 'Radio.Button':
    case 'Tag':
    case 'Tag.CheckableTag':
      return text(spec.title.split(/\s+/)[0])
    case 'Checkbox.Group':
    case 'Radio.Group':
    case 'Segmented':
    case 'Tag.CheckableTagGroup':
      return { props: { options: OPTIONS } }
    case 'Select':
    case 'AutoComplete':
    case 'Mentions':
    case 'Cascader':
      return { props: { style: { width: '200px' }, options: OPTIONS } }
    case 'Cascader.Panel':
      return {
        props: {
          options: OPTIONS.map((option) => ({
            ...option,
            children: [{ label: '子选项', value: `${option.value}-1` }],
          })),
        },
      }
    case 'TreeSelect':
      return { props: { style: { width: '200px' }, treeData: TREE } }
    case 'Tree':
    case 'Tree.DirectoryTree':
      return { props: { treeData: TREE } }
    case 'Slider':
      return { props: { defaultValue: 30 } }
    case 'Rate':
      return { props: { defaultValue: 3 } }
    case 'Avatar':
      return text('U')
    case 'Avatar.Group':
      return {
        props: {},
        children: list(node('Avatar', {}, 'A'), node('Avatar', {}, 'B')),
      }
    case 'Alert':
      return { props: { title: '提示信息', type: 'info' } }
    case 'Badge':
      return {
        props: { count: 5 },
        children: list(node('Avatar', { shape: 'square' }, 'U')),
      }
    case 'Badge.Ribbon':
      return {
        props: { text: '标签' },
        children: list(node('Card', { title: '卡片' })),
      }
    case 'Breadcrumb':
      return { props: { items: [{ title: '首页' }, { title: '列表' }] } }
    case 'Card':
      return { props: { title: '卡片标题' } }
    case 'Card.Meta':
      return { props: { title: '标题', description: '描述' } }
    case 'Collapse':
      return {
        props: {
          items: [
            { key: '1', label: '面板一', children: '内容一' },
            { key: '2', label: '面板二', children: '内容二' },
          ],
        },
      }
    case 'Descriptions':
      return {
        props: {
          title: '描述列表',
          items: [
            { key: '1', label: '名称', children: '内容' },
            { key: '2', label: '状态', children: '正常' },
          ],
        },
      }
    case 'Tabs':
      return {
        props: {
          items: [
            { key: '1', label: '标签一', children: '内容一' },
            { key: '2', label: '标签二', children: '内容二' },
          ],
        },
      }
    case 'Menu':
      return {
        props: {
          mode: 'horizontal',
          items: [
            { key: '1', label: '菜单一' },
            { key: '2', label: '菜单二' },
          ],
        },
      }
    case 'Steps':
      return {
        props: {
          current: 1,
          items: [
            { title: '步骤一' },
            { title: '步骤二' },
            { title: '步骤三' },
          ],
        },
      }
    case 'Timeline':
      return {
        props: { items: [{ content: '事件一' }, { content: '事件二' }] },
      }
    case 'Anchor':
      return {
        props: {
          items: [
            { key: '1', href: '#a', title: '锚点一' },
            { key: '2', href: '#b', title: '锚点二' },
          ],
        },
      }
    case 'Dropdown':
      return {
        props: { menu: { items: [{ key: '1', label: '菜单一' }] } },
        children: list(node('Button', {}, '下拉菜单')),
      }
    case 'Popover':
    case 'Popconfirm':
    case 'Tooltip':
      return {
        props: { title: '提示' },
        children: list(node('Button', {}, spec.title.split(/\s+/)[0])),
      }
    case 'Table':
      return {
        props: {
          columns: [
            { title: '姓名', dataIndex: 'name' },
            { title: '年龄', dataIndex: 'age' },
          ],
          dataSource: [
            { key: '1', name: '张三', age: 18 },
            { key: '2', name: '李四', age: 20 },
          ],
        },
      }
    case 'Transfer':
      return {
        props: {
          dataSource: [
            { key: '1', title: '选项一' },
            { key: '2', title: '选项二' },
          ],
          render: { type: 'JSFunction', value: '(item) => item.title' },
        },
      }
    case 'Form':
      return {
        props: { layout: 'vertical' },
        children: list(
          node(
            'Form.Item',
            { label: '名称', name: 'name' },
            list(node('Input')),
          ),
        ),
      }
    case 'Form.Item':
      return { props: { label: '名称' }, children: list(node('Input')) }
    case 'Row':
      return {
        props: { gutter: 16 },
        children: list(node('Col', { span: 12 }), node('Col', { span: 12 })),
      }
    case 'Col':
      return { props: { span: 12 } }
    case 'Layout':
      return {
        props: {},
        children: list(
          node('Layout.Header', {}),
          node('Layout.Content', { style: { minHeight: '120px' } }),
          node('Layout.Footer', {}),
        ),
      }
    case 'Space':
    case 'Flex':
      return {
        props: spec.componentName === 'Flex' ? { gap: 'small' } : {},
        children: list(
          node('Button', {}, '按钮一'),
          node('Button', {}, '按钮二'),
        ),
      }
    case 'Space.Compact':
      return {
        children: list(
          node('Input'),
          node('Button', { type: 'primary' }, '提交'),
        ),
      }
    case 'Splitter':
      return {
        props: { style: { height: '120px' } },
        children: list(node('Splitter.Panel', {}), node('Splitter.Panel', {})),
      }
    case 'Result':
      return { props: { status: 'success', title: '操作成功' } }
    case 'Statistic':
      return { props: { title: '用户数', value: 1128 } }
    case 'Statistic.Timer':
      return { props: { title: '倒计时', type: 'countdown' } }
    case 'Progress':
      return { props: { percent: 60 } }
    case 'Image':
      return {
        props: {
          width: 120,
          src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
        },
      }
    case 'QRCode':
      return { props: { value: 'https://ant.design' } }
    case 'Pagination':
      return { props: { total: 50 } }
    case 'Modal':
    case 'Drawer':
      return { props: { title: spec.title.split(/\s+/)[0] } }
    case 'Tour':
      return { props: { steps: [], open: false } }
    case 'FloatButton.BackTop':
      // shown before any scroll
      return { props: { visibilityHeight: 0 } }
    case 'Image.PreviewGroup':
      return {
        children: list(
          node('Image', {
            width: 80,
            src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
          }),
          node('Image', {
            width: 80,
            src: 'https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg',
          }),
        ),
      }
    case 'Skeleton.Node':
      return {
        props: { active: true },
        children: list(
          node('Icon', {
            type: 'DotChartOutlined',
            style: { fontSize: '40px', color: '#bfbfbf' },
          }),
        ),
      }
    case 'Upload.Dragger':
      return {
        children: list(
          node('Icon', { type: 'InboxOutlined', style: DRAGGER_ICON }),
          node('Typography.Paragraph', {}, DRAGGER_TEXT),
        ),
      }
    case 'Watermark':
      return { props: { content: '水印' } }
    case 'Upload':
      return { children: list(node('Button', {}, '点击上传')) }
    case 'BorderBeam':
      return { children: list(node('Card', { title: '卡片' })) }
    case 'FloatButton.Group':
      return { children: list(node('FloatButton'), node('FloatButton')) }
    case 'Table.Column':
      return { props: { title: '列', dataIndex: 'name' } }
    case 'Masonry':
      return {
        props: {
          columns: 2,
          gutter: 16,
          items: ['内容一', '内容二', '内容三'].map((children, i) => ({
            key: `${i + 1}`,
            children,
          })),
        },
      }
    default:
      return {}
  }
}
