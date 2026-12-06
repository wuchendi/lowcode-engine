import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (image); see https://element-plus.org/zh-CN/component/image.html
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
      '图片容器，在保留所有原生 img 的特性下，支持懒加载，自定义占位、加载失败等',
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
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/image.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片源地址',
            'en-US': 'Image source',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片源地址，同原生属性一致',
            'en-US': 'image source, same as native.',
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
              'indicate how the image should be resized to fit its container, same as object-fit.',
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
        name: 'hideOnClickModal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideOnClickModal',
            'en-US': 'When enabling preview',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当开启 preview 功能时，是否可以通过点击遮罩层关闭 preview',
            'en-US':
              'when enabling preview, use this flag to control whether clicking on backdrop can exit preview mode.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'loading',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Indicates how the browser should load the image, same as native.',
            'en-US':
              'Indicates how the browser should load the image, same as native.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'eager',
                value: 'eager',
              },
              {
                title: 'lazy',
                value: 'lazy',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用懒加载',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用懒加载',
            'en-US': 'whether to use lazy load.',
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
            'zh-CN': '开启懒加载功能后',
            'en-US': 'scrollContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '开启懒加载功能后，监听 scroll 事件的容器默认情况下，开启懒加载功能后，监听 scroll 事件的容器',
            'en-US':
              'the container to add scroll listener when using lazy load. By default, the container to add scroll listener when using lazy load.',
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
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性 alt',
            'en-US': 'Native attribute alt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性 alt',
            'en-US': 'native attribute alt.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'referrerpolicy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'referrerpolicy',
            'en-US': 'referrerpolicy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性 referrerPolicy。',
            'en-US': 'native attribute referrerPolicy.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'crossorigin',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'crossorigin',
            'en-US': 'Native attribute crossorigin',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性 crossorigin',
            'en-US': 'native attribute crossorigin.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'anonymous',
                value: 'anonymous',
              },
              {
                title: 'use-credentials',
                value: 'use-credentials',
              },
            ],
          },
        },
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
            'en-US': 'allow big image preview.',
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
            'zh-CN': '图片预览的 z-index',
            'en-US': 'Image preview z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置图片预览的 z-index',
            'en-US': 'set image preview z-index.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'initialIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始预览图像索引',
            'en-US': 'Initial preview image index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始预览图像索引，小于 url-list 的长度',
            'en-US':
              'initial preview image index, less than the length of url-list.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'zh-CN': '是否可以通过按下 ESC 关闭 Image Viewer',
            'en-US': 'whether the image-viewer can be closed by pressing ESC.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'previewTeleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'previewTeleported',
            'en-US': 'previewTeleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'image-viewer 是否插入至 body 元素上。嵌套的父元素属性会发生修改时应该将此属性设置为 true',
            'en-US':
              'whether to append image-viewer to body. A nested parent element attribute transform should have this attribute set to true.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'infinite',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以无限循环预览',
            'en-US': 'infinite',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以无限循环预览',
            'en-US': 'whether the viewer preview is infinite.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'zoomRate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图像查看器缩放事件的缩放速率',
            'en-US': 'zoomRate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图像查看器缩放事件的缩放速率。',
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
        name: 'showProgress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showProgress',
            'en-US': 'showProgress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to display the preview image progress content.',
            'en-US': 'whether to display the preview image progress content.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当图像尚未加载时',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当图像尚未加载时，自定义的占位符内容',
            'en-US': "custom placeholder content when image hasn't loaded yet.",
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
            'zh-CN': '自定义图像加载失败的内容',
            'en-US': 'error',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图像加载失败的内容',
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
      {
        name: 'viewer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当图像预览时自定义内容',
            'en-US': 'viewer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当图像预览时自定义内容',
            'en-US': 'custom content when image preview.',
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
        name: 'imageviewerslots',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'imageviewerslots',
            'en-US': 'imageviewerslots',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when you allow big image preview, image viewer slots all can be used, except default.',
            'en-US':
              'when you allow big image preview, image viewer slots all can be used, except default.',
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
            'en-US': 'same as native load.',
          },
          template:
            "onLoad(...args, extParams) {\n  // same as native load.\n  console.log('onLoad', ...args)\n}",
        },
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN': '图片加载失败触发',
            'en-US': 'same as native error.',
          },
          template:
            "onError(...args, extParams) {\n  // same as native error.\n  console.log('onError', ...args)\n}",
        },
        {
          name: 'onSwitch',
          description: {
            type: 'i18n',
            'zh-CN': '切换图像时触发。',
            'en-US': 'trigger when switching images.',
          },
          template:
            "onSwitch(...args, extParams) {\n  // trigger when switching images.\n  console.log('onSwitch', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN':
              '当点击 X 按钮或者在hide-on-click-modal为 true 时点击遮罩层时触发',
            'en-US':
              'trigger when clicking on close button or when hide-on-click-modal enabled clicking on backdrop.',
          },
          template:
            "onClose(...args, extParams) {\n  // trigger when clicking on close button or when hide-on-click-modal enabled clicking on backdrop.\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onShow',
          description: {
            type: 'i18n',
            'zh-CN': '当 Viewer 显示时触发',
            'en-US': 'trigger when the viewer displays',
          },
          template:
            "onShow(...args, extParams) {\n  // trigger when the viewer displays\n  console.log('onShow', ...args)\n}",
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
