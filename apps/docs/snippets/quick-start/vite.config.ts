import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    // 这些模块不打包，直接用 index.html 里脚本提供的全局变量
    globals({
      ...PAGE_GLOBALS,
      antd: 'antd',
      '@ant-design/icons': 'icons',
      dayjs: 'dayjs',
      '@cdlab996/lowcode-engine': 'LowCodeEngine',
      '@cdlab996/lowcode-setters': 'LowCodeEngineExt',
    }),
  ],
})
