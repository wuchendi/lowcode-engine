import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (image); see https://element-plus.org/zh-CN/component/image.html
const meta = {
  componentName: 'ElImageViewer',
  title: {
    type: 'i18n',
    'zh-CN': '图片 ImageViewer',
    'en-US': 'Image ImageViewer',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/image.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'urlList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'urlList',
            'en-US': 'Preview link list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'preview link list.',
            'en-US': 'preview link list.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zIndex',
            'en-US': 'Preview backdrop z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'preview backdrop z-index.',
            'en-US': 'preview backdrop z-index.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'initialIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'initialIndex',
            'en-US': 'initialIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'the initial preview image index, less than or equal to the length of url-list.',
            'en-US':
              'the initial preview image index, less than or equal to the length of url-list.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'infinite',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'infinite',
            'en-US': 'Whether preview is infinite',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether preview is infinite.',
            'en-US': 'whether preview is infinite.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'hideOnClickModal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideOnClickModal',
            'en-US': 'hideOnClickModal',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether user can emit close event when clicking backdrop.',
            'en-US':
              'whether user can emit close event when clicking backdrop.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether to append image itself to body. A nested parent element attribute transform should have this attribute set to true.',
            'en-US':
              'whether to append image itself to body. A nested parent element attribute transform should have this attribute set to true.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'zoomRate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zoomRate',
            'en-US': 'zoomRate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the zoom rate of the image viewer zoom event.',
            'en-US': 'the zoom rate of the image viewer zoom event.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1.2,
      },
      {
        name: 'scale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scale',
            'en-US': 'The preview image scale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the preview image scale.',
            'en-US': 'the preview image scale.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'minScale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'minScale',
            'en-US': 'minScale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the min scale of the image viewer zoom event.',
            'en-US': 'the min scale of the image viewer zoom event.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0.2,
      },
      {
        name: 'maxScale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxScale',
            'en-US': 'maxScale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the max scale of the image viewer zoom event.',
            'en-US': 'the max scale of the image viewer zoom event.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 7,
      },
      {
        name: 'closeOnPressEscape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnPressEscape',
            'en-US': 'closeOnPressEscape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the image-viewer can be closed by pressing ESC.',
            'en-US': 'whether the image-viewer can be closed by pressing ESC.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showProgress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showProgress',
            'en-US': 'showProgress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to display the preview image progress content',
            'en-US': 'whether to display the preview image progress content',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'progress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'progress',
            'en-US': 'Custom progress content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'custom progress content (Priority is higher than show-progress prop)',
            'en-US':
              'custom progress content (Priority is higher than show-progress prop)',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'toolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'toolbar',
            'en-US': 'Custom toolbar content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom toolbar content',
            'en-US': 'custom toolbar content',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'viewer-placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'viewer-placeholder',
            'en-US': 'viewer-placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "custom placeholder content when the image hasn't loaded yet.",
            'en-US':
              "custom placeholder content when the image hasn't loaded yet.",
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'viewer-error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'viewer-error',
            'en-US': 'viewer-error',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom image load failed content.',
            'en-US': 'custom image load failed content.',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN':
              'trigger when clicking on close button or when hide-on-click-modal enabled clicking on backdrop.',
            'en-US':
              'trigger when clicking on close button or when hide-on-click-modal enabled clicking on backdrop.',
          },
          template:
            "onClose(...args, extParams) {\n  // trigger when clicking on close button or when hide-on-click-modal enabled clicking on backdrop.\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN': 'same as native error.',
            'en-US': 'same as native error.',
          },
          template:
            "onError(...args, extParams) {\n  // same as native error.\n  console.log('onError', ...args)\n}",
        },
        {
          name: 'onSwitch',
          description: {
            type: 'i18n',
            'zh-CN': 'trigger when switching images.',
            'en-US': 'trigger when switching images.',
          },
          template:
            "onSwitch(...args, extParams) {\n  // trigger when switching images.\n  console.log('onSwitch', ...args)\n}",
        },
        {
          name: 'onRotate',
          description: {
            type: 'i18n',
            'zh-CN': 'trigger when rotating images.',
            'en-US': 'trigger when rotating images.',
          },
          template:
            "onRotate(...args, extParams) {\n  // trigger when rotating images.\n  console.log('onRotate', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '图片 ImageViewer',
        'en-US': 'Image ImageViewer',
      },
      screenshot: './screenshots/image-viewer.webp',
      schema: {
        componentName: 'ElImageViewer',
        props: {},
        children: '图片',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
