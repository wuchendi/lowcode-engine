import { createReadStream, existsSync, statSync, watch } from 'node:fs'
import { cp, mkdir, writeFile } from 'node:fs/promises'
import type { ServerResponse } from 'node:http'
import { createRequire } from 'node:module'
import {
  basename,
  dirname,
  extname,
  join,
  relative,
  resolve,
  sep,
} from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import type { Connect, Plugin } from 'vite'

/** The `packages` directory of the workspace. */
export const packages = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../packages',
)

/** A file of a package resolved from `from` (a file or directory URL / path). */
export function packageFile(from: string, name: string, file: string) {
  // The package directory along Node's lookup paths: an `exports` map may
  // hide `<name>/package.json`
  const paths = createRequire(from).resolve.paths(name) ?? []
  const dir = paths
    .map((path) => join(path, name))
    .find((path) => existsSync(join(path, 'package.json')))
  if (!dir) throw new Error(`Cannot find the package ${name} from ${from}`)
  return join(dir, file)
}

/** Modules provided as globals by the vendor scripts of a designer page. */
export const DESIGNER_GLOBALS: Record<string, string> = {
  ...PAGE_GLOBALS,
  antd: 'antd',
  '@ant-design/icons': 'icons',
  dayjs: 'dayjs',
  '@cdlab996/lowcode-engine': 'LowCodeEngine',
  '@cdlab996/lowcode-setters': 'LowCodeEngineExt',
}

/**
 * The runtime files the designer serves: the engine and its globals (React,
 * antd, dayjs, lodash) and the setters, resolved from the app at `from`.
 */
export function commonRuntimeFiles(from: string): Record<string, string> {
  const files: Record<string, string> = {}
  const vendor: Record<string, [string, string]> = {
    // React 19 ships no UMD builds: the engine package builds these globals
    'react.js': ['@cdlab996/lowcode-engine', 'dist/js/react.js'],
    'react-dom.js': ['@cdlab996/lowcode-engine', 'dist/js/react-dom.js'],
    'lodash.js': ['lodash', 'lodash.min.js'],
    'dayjs.js': ['dayjs', 'dayjs.min.js'],
    'antd.js': ['antd', 'dist/antd.min.js'],
    'antd-icons.js': ['@ant-design/icons', 'dist/index.umd.min.js'],
    'engine-core.js': ['@cdlab996/lowcode-engine', 'dist/js/engine-core.js'],
    'engine-core.css': ['@cdlab996/lowcode-engine', 'dist/css/engine-core.css'],
  }
  for (const [name, [pkg, file]] of Object.entries(vendor)) {
    files[`runtime/vendor/${name}`] = packageFile(from, pkg, file)
  }
  const setters = join(packages, 'plugins', 'setters', 'dist')
  files['runtime/setters/setters.js'] = join(setters, 'setters.js')
  files['runtime/setters/setters.css'] = join(setters, 'setters.css')
  return files
}

/** Content types of the runtime files that are not scripts. */
const CONTENT_TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
}

const RELOAD_PATH = '/__designer_reload'

/**
 * Development mode (`pnpm dev`): reloads the open pages through server-sent
 * events when the designer build or a served package build changes.
 */
function watchForReload(paths: string[], send: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined
  const changed = () => {
    clearTimeout(timer)
    timer = setTimeout(send, 300)
  }
  for (const path of paths) {
    if (existsSync(path) && statSync(path).isDirectory()) {
      watch(path, { recursive: true }, changed)
    } else if (existsSync(dirname(path))) {
      // Ignore the removal when a build empties its output
      watch(dirname(path), (_event, name) => {
        if (name === basename(path) && existsSync(path)) changed()
      })
    }
  }
}

export interface DesignerRuntimeOptions {
  /** The app directory. */
  root: string
  /** Runtime files by route: a file or a directory. */
  files: Record<string, string>
  /** Whether a file of a runtime directory is served and copied. */
  isPublished: (route: string, file: string) => boolean
  /** Development mode (`pnpm dev`). */
  dev: boolean
}

/**
 * The plugins of a designer app: the page globals and the runtime files served by the dev server and, in development mode, by
 * the preview server (straight from the packages, with page reloads); copied
 * into the output by production builds.
 */
export function designerRuntime({
  root,
  files,
  isPublished,
  dev,
}: DesignerRuntimeOptions): Plugin[] {
  // Written by a development build once its files are written
  const buildStamp = resolve(root, 'dist/.build-stamp')

  const lookup = (url: string) => {
    const path = decodeURIComponent(url.split('?')[0]).replace(/^\//, '')
    for (const [route, source] of Object.entries(files)) {
      if (path === route) return source
      if (path.startsWith(`${route}/`)) {
        const file = path.slice(route.length + 1)
        return isPublished(route, file) ? join(source, file) : undefined
      }
    }
  }
  const serveFiles: Connect.NextHandleFunction = (req, res, next) => {
    const file = req.url && lookup(req.url)
    if (!file || !existsSync(file)) return next()
    res.setHeader(
      'Content-Type',
      CONTENT_TYPES[extname(file)] ?? 'text/javascript',
    )
    createReadStream(file).pipe(res)
  }

  return [
    globals(DESIGNER_GLOBALS, { prebundle: true }),
    {
      name: 'designer:runtime',
      configureServer(server) {
        server.middlewares.use(serveFiles)
      },
      configurePreviewServer(server) {
        if (!dev) return
        const clients = new Set<ServerResponse>()
        server.middlewares.use(RELOAD_PATH, (req, res) => {
          res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
          })
          clients.add(res)
          req.on('close', () => clients.delete(res))
        })
        server.middlewares.use(serveFiles)
        watchForReload(
          [
            buildStamp,
            ...Object.values(files).filter((file) => file.startsWith(packages)),
          ],
          () => {
            for (const client of clients) client.write('data: reload\n\n')
          },
        )
      },
      transformIndexHtml(html) {
        if (!dev) return html
        return html.replace(
          '</body>',
          `<script>new EventSource('${RELOAD_PATH}').onmessage = () => location.reload()</script></body>`,
        )
      },
      async writeBundle(options) {
        // The development preview serves them from the packages
        if (dev) return writeFile(buildStamp, String(Date.now()))
        const outDir = options.dir ?? resolve(root, 'dist')
        for (const [route, source] of Object.entries(files)) {
          const target = join(outDir, route)
          await mkdir(dirname(target), { recursive: true })
          await cp(source, target, {
            recursive: true,
            filter: (path) =>
              path === source ||
              isPublished(route, relative(source, path).split(sep).join('/')),
          })
        }
      },
    },
  ]
}
