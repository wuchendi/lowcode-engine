import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (uploader); see https://vant-ui.github.io/vant/#/zh-CN/uploader
const meta = {
  componentName: 'VanUploader',
  title: {
    type: 'i18n',
    'zh-CN': '文件上传',
    'en-US': 'Uploader',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于将本地的图片或文件上传至服务器，并在上传过程中展示预览图和上传进度。目前 Uploader 组件不包含将文件上传至服务器的接口逻辑，该步骤需要自行实现。',
    'en-US':
      'Used to upload a local image or file to the server and display a preview image and upload progress during the upload process. The Uploader component does not currently contain the interface logic for uploading files to the server, this step needs to be implemented by the user.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/uploader',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已上传的文件列表',
            'en-US': 'List of uploaded files',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '已上传的文件列表',
            'en-US': 'List of uploaded files',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'accept',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '允许上传的文件类型',
            'en-US': 'Accepted file type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '允许上传的文件类型，详细说明',
            'en-US': 'Accepted file type',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识符',
            'en-US': 'Input name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标识符，通常为一个唯一的字符串或数字，可以在回调函数的第二项参数中获取',
            'en-US': 'Input name, usually a unique string or number',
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
        name: 'previewSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预览图和上传区域的尺寸',
            'en-US': 'Size of preview image',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预览图和上传区域的尺寸，默认单位为 px',
            'en-US': 'Size of preview image',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '80px',
      },
      {
        name: 'previewImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在上传完成后展示预览图',
            'en-US': 'previewImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在上传完成后展示预览图',
            'en-US': 'Whether to show image preview',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'previewFullImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'previewFullImage',
            'en-US': 'previewFullImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击预览图后展示全屏图片预览',
            'en-US':
              'Whether to show full screen image preview when image is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'previewOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '全屏图片预览的配置项',
            'en-US': 'previewOptions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '全屏图片预览的配置项，可选值见 ImagePreview',
            'en-US': 'Options of full screen image preview, see ImagePreview',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启图片多选',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启图片多选，部分安卓机型不支持',
            'en-US': 'Whether to enable multiple selection pictures',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用文件上传',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用文件上传',
            'en-US': 'Whether to disabled the upload',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将上传区域设置为只读状态',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将上传区域设置为只读状态',
            'en-US': 'Whether to make upload area readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'deletable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示删除按钮',
            'en-US': 'deletable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示删除按钮',
            'en-US': 'Whether to show delete icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'reupload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启覆盖上传',
            'en-US': 'Whether to enable reupload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启覆盖上传，开启后会关闭图片预览',
            'en-US':
              'Whether to enable reupload, if enabled, the image preview will be disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showUpload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示上传区域',
            'en-US': 'showUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示上传区域',
            'en-US': 'Whether to show upload area',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'lazyLoad',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启图片懒加载',
            'en-US': 'lazyLoad',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启图片懒加载，须配合 Lazyload 组件使用',
            'en-US':
              'Whether to enable lazy load, should register Lazyload component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'capture',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片选取模式',
            'en-US': 'Capture',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片选取模式，可选值为 camera (直接调起摄像头)',
            'en-US': 'Capture, can be set to camera',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'afterRead',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件读取完成后的回调函数',
            'en-US': 'afterRead',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件读取完成后的回调函数',
            'en-US': 'Hook after reading the file',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'beforeRead',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件读取前的回调函数',
            'en-US': 'beforeRead',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '文件读取前的回调函数，返回 false 可终止文件读取，支持返回 Promise',
            'en-US':
              'Hook before reading the file, return false to stop reading the file, can return Promise',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'beforeDelete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件删除前的回调函数',
            'en-US': 'beforeDelete',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '文件删除前的回调函数，返回 false 可终止文件删除，支持返回 Promise',
            'en-US':
              'Hook before delete the file, return false to stop deleting the file, can return Promise',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'maxSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件大小限制',
            'en-US': 'Max size of file',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件大小限制，单位为 byte',
            'en-US': 'Max size of file',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件上传数量限制',
            'en-US': 'Max count of image',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件上传数量限制',
            'en-US': 'Max count of image',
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
        name: 'resultType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件读取结果类型',
            'en-US': 'resultType',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件读取结果类型，可选值为 file text',
            'en-US': 'Type of file read result, can be set to file text',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'file',
                value: 'file',
              },
              {
                title: 'text',
                value: 'text',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'dataUrl',
      },
      {
        name: 'uploadText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传区域文字提示',
            'en-US': 'Upload text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传区域文字提示',
            'en-US': 'Upload text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'imageFit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预览图裁剪模式',
            'en-US': 'Preview image fit mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预览图裁剪模式，可选值见 Image 组件',
            'en-US': 'Preview image fit mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'cover',
      },
      {
        name: 'uploadIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传区域图标名称或图片链接',
            'en-US': 'Upload icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传区域图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Upload icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'photograph',
      },
      {
        name: 'preview-delete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义删除按钮',
            'en-US': 'Custom delete icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义删除按钮',
            'en-US': 'Custom delete icon',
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
        name: 'preview-cover',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'preview-cover',
            'en-US': 'preview-cover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义覆盖在预览区域上方的内容',
            'en-US': 'Custom content that covers the image preview',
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
          name: 'onOversize',
          description: {
            type: 'i18n',
            'zh-CN': '文件大小超过限制时触发',
            'en-US': 'Emitted when file size over limit',
          },
          template:
            "onOversize(extParams) {\n  // Emitted when file size over limit\n  console.log('onOversize', extParams)\n}",
        },
        {
          name: 'onClickUpload',
          description: {
            type: 'i18n',
            'zh-CN': '点击上传区域时触发',
            'en-US': 'Emitted when click upload area',
          },
          template:
            "onClickUpload(extParams) {\n  // Emitted when click upload area\n  console.log('onClickUpload', extParams)\n}",
        },
        {
          name: 'onClickPreview',
          description: {
            type: 'i18n',
            'zh-CN': '点击预览图时触发',
            'en-US': 'Emitted when preview image is clicked',
          },
          template:
            "onClickPreview(extParams) {\n  // Emitted when preview image is clicked\n  console.log('onClickPreview', extParams)\n}",
        },
        {
          name: 'onClickReupload',
          description: {
            type: 'i18n',
            'zh-CN': '点击覆盖上传时触发',
            'en-US': 'Emitted when reupload image is clicked',
          },
          template:
            "onClickReupload(extParams) {\n  // Emitted when reupload image is clicked\n  console.log('onClickReupload', extParams)\n}",
        },
        {
          name: 'onClosePreview',
          description: {
            type: 'i18n',
            'zh-CN': '关闭全屏图片预览时触发',
            'en-US': 'Emitted when the full screen image preview is closed',
          },
          template:
            "onClosePreview(extParams) {\n  // Emitted when the full screen image preview is closed\n  console.log('onClosePreview', extParams)\n}",
        },
        {
          name: 'onDelete',
          description: {
            type: 'i18n',
            'zh-CN': '删除文件预览时触发',
            'en-US': 'Emitted when preview file is deleted',
          },
          template:
            "onDelete(extParams) {\n  // Emitted when preview file is deleted\n  console.log('onDelete', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '文件上传',
        'en-US': 'Uploader',
      },
      screenshot: './screenshots/uploader.webp',
      schema: {
        componentName: 'VanUploader',
        props: {},
        children: '文件上传',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
