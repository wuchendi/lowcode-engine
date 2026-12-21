import { cpSync } from 'node:fs'

const engine = '@cdlab996/lowcode-engine/dist'
const react = '@cdlab996/lowcode-react/dist'
const setters = '@cdlab996/lowcode-setters/dist'

const files = {
  'react.js': `${engine}/js/react.js`,
  'react-dom.js': `${engine}/js/react-dom.js`,
  'lodash.js': 'lodash/lodash.min.js',
  'dayjs.js': 'dayjs/dayjs.min.js',
  'antd.js': 'antd/dist/antd.min.js',
  'antd-icons.js': '@ant-design/icons/dist/index.umd.min.js',
  'engine-core.js': `${engine}/js/engine-core.js`,
  'engine-core.css': `${engine}/css/engine-core.css`,
  'setters.js': `${setters}/setters.js`,
  'setters.css': `${setters}/setters.css`,
  'simulator.js': `${react}/js/react-simulator.js`,
  'simulator.css': `${react}/css/react-simulator.css`,
  antd: '@cdlab996/lowcode-materials-antd/dist',
}

for (const [name, source] of Object.entries(files)) {
  cpSync(`node_modules/${source}`, `public/runtime/${name}`, {
    recursive: true,
    dereference: true,
  })
}
