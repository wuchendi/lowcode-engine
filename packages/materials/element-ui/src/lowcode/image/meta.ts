import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (image); see https://element.eleme.cn/#/zh-CN/component/image
const meta = {
  componentName: 'ElImage',
  title: {
    type: 'i18n',
    'zh-CN': '图片',
    'en-US': 'Image',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '图片容器，在保留原生img的特性下，支持懒加载，自定义占位、加载失败等',
    'en-US':
      'Besides the native features of img, support lazy load, custom placeholder and load failure, etc.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/image',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片源',
            'en-US': 'Image source',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片源，同原生',
            'en-US': 'Image source, same as native',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'fit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确定图片如何适应容器框',
            'en-US': 'fit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确定图片如何适应容器框，同原生 object-fit',
            'en-US':
              'Indicate how the image should be resized to fit its container, same as object-fit',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'fill',
                value: 'fill',
              },
              {
                title: 'contain',
                value: 'contain',
              },
              {
                title: 'cover',
                value: 'cover',
              },
              {
                title: 'none',
                value: 'none',
              },
              {
                title: 'scale-down',
                value: 'scale-down',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 alt',
            'en-US': 'Native alt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 alt',
            'en-US': 'Native alt',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'referrerPolicy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'referrerPolicy',
            'en-US': 'Native referrerPolicy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 referrerPolicy',
            'en-US': 'Native referrerPolicy',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启懒加载',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启懒加载',
            'en-US': 'Whether to use lazy load',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'scrollContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开启懒加载后',
            'en-US': 'scrollContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开启懒加载后，监听 scroll 事件的容器',
            'en-US':
              'The container to add scroll listener when using lazy load',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'previewSrcList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开启图片预览功能',
            'en-US': 'Allow big image preview',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开启图片预览功能',
            'en-US': 'allow big image preview',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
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
            'zh-CN': '图片预览的 z-index',
            'en-US': 'Image preview z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置图片预览的 z-index',
            'en-US': 'set image preview z-index',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2000,
      },
      {
        name: 'initialIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片预览初始图片index',
            'en-US': 'Image preview array index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片预览初始图片index',
            'en-US': 'set image preview array index',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片未加载的占位内容',
            'en-US': 'Triggers when image load',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片未加载的占位内容',
            'en-US': 'Triggers when image load',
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
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载失败的内容',
            'en-US': 'error',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载失败的内容',
            'en-US': 'Triggers when image load failed',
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
          name: 'onLoad',
          description: {
            type: 'i18n',
            'zh-CN': '图片加载成功触发',
            'en-US': 'Same as native load',
          },
          template:
            "onLoad(extParams) {\n  // Same as native load\n  console.log('onLoad', extParams)\n}",
        },
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN': '图片加载失败触发',
            'en-US': 'Same as native error',
          },
          template:
            "onError(extParams) {\n  // Same as native error\n  console.log('onError', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '图片',
        'en-US': 'Image',
      },
      screenshot: './screenshots/image.webp',
      schema: {
        componentName: 'ElImage',
        props: {
          src: 'https://img01.yzcdn.cn/vant/cat.jpeg',
          style: {
            width: '100px',
            height: '100px',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
