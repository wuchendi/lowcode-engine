import classNames from 'classnames'
import type { ElementType, ReactElement } from 'react'
import { createElement } from 'react'

const supportedEvents = [
  // MouseEvents
  {
    name: 'onClick',
    description: { type: 'i18n', 'zh-CN': '点击时', 'en-US': 'On click' },
  },
  {
    name: 'onDoubleClick',
    description: {
      type: 'i18n',
      'zh-CN': '双击时',
      'en-US': 'On double click',
    },
  },
  {
    name: 'onMouseDown',
    description: { type: 'i18n', 'zh-CN': '鼠标按下', 'en-US': 'Mouse down' },
  },
  {
    name: 'onMouseEnter',
    description: { type: 'i18n', 'zh-CN': '鼠标进入', 'en-US': 'Mouse enter' },
  },
  {
    name: 'onMouseMove',
    description: { type: 'i18n', 'zh-CN': '鼠标移动', 'en-US': 'Mouse move' },
  },
  {
    name: 'onMouseOut',
    description: { type: 'i18n', 'zh-CN': '鼠标移出', 'en-US': 'Mouse out' },
  },
  {
    name: 'onMouseOver',
    description: { type: 'i18n', 'zh-CN': '鼠标悬停', 'en-US': 'Mouse over' },
  },
  {
    name: 'onMouseUp',
    description: { type: 'i18n', 'zh-CN': '鼠标松开', 'en-US': 'Mouse up' },
  },
  // Focus Events
  {
    name: 'onFocus',
    description: { type: 'i18n', 'zh-CN': '获得焦点', 'en-US': 'Focus' },
    snippet: '',
  },
  {
    name: 'onBlur',
    description: { type: 'i18n', 'zh-CN': '失去焦点', 'en-US': 'Blur' },
    snippet: '',
  },
  // Form Events
  {
    name: 'onChange',
    description: {
      type: 'i18n',
      'zh-CN': '值改变时',
      'en-US': 'On value change',
    },
    snippet: '',
  },
  {
    name: 'onSelect',
    description: { type: 'i18n', 'zh-CN': '选择', 'en-US': 'Select' },
  },
  {
    name: 'onInput',
    description: { type: 'i18n', 'zh-CN': '输入', 'en-US': 'Input' },
    snippet: '',
  },
  {
    name: 'onReset',
    description: { type: 'i18n', 'zh-CN': '重置', 'en-US': 'Reset' },
    snippet: '',
  },
  {
    name: 'onSubmit',
    description: { type: 'i18n', 'zh-CN': '提交', 'en-US': 'Submit' },
    snippet: '',
  },
  // Clipboard Events
  {
    name: 'onCopy',
    description: { type: 'i18n', 'zh-CN': '复制', 'en-US': 'Copy' },
    snippet: '',
  },
  {
    name: 'onCut',
    description: { type: 'i18n', 'zh-CN': '剪切', 'en-US': 'Cut' },
    snippet: '',
  },
  {
    name: 'onPaste',
    description: { type: 'i18n', 'zh-CN': '粘贴', 'en-US': 'Paste' },
    snippet: '',
  },

  // Keyboard Events
  {
    name: 'onKeyDown',
    description: { type: 'i18n', 'zh-CN': '键盘按下', 'en-US': 'Key down' },
    snippet: '',
  },
  {
    name: 'onKeyPress',
    description: {
      type: 'i18n',
      'zh-CN': '键盘按下并释放',
      'en-US': 'Key press',
    },
    snippet: '',
  },
  {
    name: 'onKeyUp',
    description: { type: 'i18n', 'zh-CN': '键盘松开', 'en-US': 'Key up' },
    snippet: '',
  },
  // Touch Events
  {
    name: 'onTouchCancel',
    description: { type: 'i18n', 'zh-CN': '触摸退出', 'en-US': 'Touch cancel' },
    snippet: '',
  },
  {
    name: 'onTouchEnd',
    description: { type: 'i18n', 'zh-CN': '触摸结束', 'en-US': 'Touch end' },
    snippet: '',
  },
  {
    name: 'onTouchMove',
    description: { type: 'i18n', 'zh-CN': '触摸移动', 'en-US': 'Touch move' },
    snippet: '',
  },
  {
    name: 'onTouchStart',
    description: { type: 'i18n', 'zh-CN': '触摸开始', 'en-US': 'Touch start' },
    snippet: '',
  },
  // UI Events
  {
    name: 'onScroll',
    description: { type: 'i18n', 'zh-CN': '滚动', 'en-US': 'Scroll' },
    snippet: '',
  },
  {
    name: 'onLoad',
    description: { type: 'i18n', 'zh-CN': '加载完毕', 'en-US': 'Loaded' },
    snippet: '',
  },
  {
    name: 'onWheel',
    description: { type: 'i18n', 'zh-CN': '滚轮事件', 'en-US': 'Wheel' },
    snippet: '',
  },
  // Animation Events
  {
    name: 'onAnimationStart',
    description: {
      type: 'i18n',
      'zh-CN': '动画开始',
      'en-US': 'Animation start',
    },
  },
  {
    name: 'onAnimationEnd',
    description: {
      type: 'i18n',
      'zh-CN': '动画结束',
      'en-US': 'Animation end',
    },
  },
]

// eslint-disable-next-line func-call-spacing
const builtinComponents = new Map<string, (props: any) => ReactElement>()
function getBlockElement(tag: string): (props: any) => ReactElement {
  if (builtinComponents.has(tag)) {
    return builtinComponents.get(tag)!
  }
  const mock = ({ className, children, ...rest }: any = {}) => {
    const props = {
      ...rest,
      className: classNames('lc-block-container', className),
    }
    return createElement(tag, props, children)
  }

  mock.metadata = {
    componentName: tag,
    // selfControlled: true,
    configure: {
      props: [],
      events: {
        supportedEvents,
      },
      styles: {
        supportClassName: true,
        supportInlineStyle: true,
      },
      component: {
        ...metasMap[tag],
      },
    },
  }

  builtinComponents.set(tag, mock)
  return mock
}

const HTMLBlock = [
  'div',
  'p',
  'article',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'aside',
  'blockquote',
  'footer',
  'form',
  'header',
  'table',
  'tbody',
  'section',
  'ul',
  'li',
]

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HTMLInlineBlock = ['a', 'b', 'span', 'em']
export function getIntrinsicMock(tag: string): ElementType {
  if (HTMLBlock.indexOf(tag) > -1) {
    return getBlockElement(tag)
  }

  return tag as any
}

const metasMap: any = {
  div: {
    isContainer: true,
    nesting: {
      ancestorBlacklist: 'p',
    },
  },
  ul: {
    isContainer: true,
    nesting: {
      childWhitelist: 'li',
    },
  },
  p: {
    isContainer: true,
    nesting: {
      ancestorBlacklist: 'button,p',
    },
  },
  li: {
    isContainer: true,
    nesting: {
      parentWhitelist: 'ui,ol',
    },
  },
  span: {
    isContainer: true,
    selfControlled: true,
  },
  a: {
    isContainer: true,
    nesting: {
      ancestorBlacklist: 'a',
    },
  },
  b: {
    isContainer: true,
  },
  strong: {
    isContainer: true,
  },
  em: {
    isContainer: true,
  },
  i: {
    isContainer: true,
  },
  form: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'form,button',
    },
  },
  table: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  caption: {
    isContainer: true,
    selfControlled: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  select: {
    isContainer: true,
    selfControlled: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  button: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  input: {
    isContainer: false,
    nestingRule: {
      ancestorBlacklist: 'button,h1,h2,h3,h4,h5,h6',
    },
  },
  textarea: {
    isContainer: false,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  image: {
    isContainer: false,
  },
  canvas: {
    isContainer: false,
  },
  br: {
    isContainer: false,
  },
  h1: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  h2: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  h3: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  h4: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  h5: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  h6: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  article: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  aside: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  footer: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  header: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  blockquote: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  address: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  section: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'p,h1,h2,h3,h4,h5,h6,button',
    },
  },
  summary: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
  nav: {
    isContainer: true,
    nestingRule: {
      ancestorBlacklist: 'button',
    },
  },
}
