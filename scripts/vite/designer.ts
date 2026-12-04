import {
  createReadStream,
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  watch,
} from 'node:fs'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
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
import type { Connect, Plugin } from 'vite'
import { globals, PAGE_GLOBALS } from './globals'

/** The `packages` directory of the workspace. */
export const packages = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../packages',
)

/** A file of a package resolved from `from` (a file or directory URL / path). */
export function packageFile(from: string, name: string, file: string) {
  // The package directory along Node's lookup paths: an `exports` map may
  // hide `<name>/package.json` (monaco-editor's does)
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
  '@cdlab996/lowcode-engine': 'AliLowCodeEngine',
  '@cdlab996/lowcode-engine-ext-vue': 'AliLowCodeEngineExt',
}

/**
 * The runtime files the designer serves: the engine and its globals (React,
 * antd, dayjs, lodash), Monaco and engine-ext, resolved from the app at
 * `from`.
 */
export function commonRuntimeFiles(from: string): Record<string, string> {
  const files: Record<string, string> = {}
  const vendor: Record<string, [string, string]> = {
    // React 19 ships no UMD builds: the engine package builds these globals
    'react.js': ['@cdlab996/lowcode-engine', 'dist/js/react.js'],
    'react-dom.js': ['@cdlab996/lowcode-engine', 'dist/js/react-dom.js'],
    'prop-types.js': ['prop-types', 'prop-types.min.js'],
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
  files['runtime/monaco/vs'] = packageFile(from, 'monaco-editor', 'min/vs')
  const ext = join(packages, 'plugins', 'engine-ext-vue', 'dist')
  files['runtime/engine-ext/engine-ext.js'] = join(ext, 'engine-ext.js')
  files['runtime/engine-ext/engine-ext.css'] = join(ext, 'engine-ext.css')
  return files
}

/**
 * Which files of Monaco's `min/vs` ship: Monaco loads languages and
 * translations on demand, only the used ones are kept. Language services
 * are `language/<name>/`; tokenizers are chunks `<id>-<hash>.js` that its
 * registry (`basic-languages/monaco.contribution.js`) loads by language id,
 * with the chunks they import (javascript imports typescript).
 */
export function monacoPublishFilter(
  vs: string,
  languages: string[],
  tokenizers: string[],
) {
  const registry = readFileSync(
    join(vs, 'basic-languages/monaco.contribution.js'),
    'utf8',
  )
  const chunks = new Map<string, string>()
  for (const [, id, chunk] of registry.matchAll(
    /id:"([\w-]+)"[^}]*?\(\["\.\.\/([\w-]+)"\]/g,
  )) {
    chunks.set(id, chunk)
  }
  const tokenizerChunks = new Set(chunks.values())
  const kept = new Set<string>()
  const keep = (chunk: string) => {
    if (kept.has(chunk)) return
    kept.add(chunk)
    const source = readFileSync(join(vs, `${chunk}.js`), 'utf8')
    const deps = source.match(/^define\("[^"]*",\[([^\]]*)\]/)?.[1] ?? ''
    for (const [, dep] of deps.matchAll(/"\.\/([\w-]+)"/g)) {
      if (tokenizerChunks.has(dep)) keep(dep)
    }
  }
  for (const id of tokenizers) {
    const chunk = chunks.get(id)
    if (!chunk) throw new Error(`Monaco has no tokenizer for "${id}"`)
    keep(chunk)
  }
  return (file: string) => {
    if (file.startsWith('nls/lang/')) return false
    const [dir, name] = file.split('/')
    if (dir === 'language' && name) return languages.includes(name)
    const chunk = file.replace(/\.js$/, '')
    if (tokenizerChunks.has(chunk)) return kept.has(chunk)
    return true
  }
}

/** Content types of the runtime files that are not scripts. */
const CONTENT_TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
}

/**
 * The CDN Monaco of the code editors (`@monaco-editor/loader` configured by
 * `@cdlab996/lowcode-plugin-base-monaco-editor`): the self-hosted one instead,
 * loaded when an editor first opens. Absolute: the workers resolve it too.
 */
const CDN_MONACO =
  /(["'`])https:\/\/g\.alicdn\.com\/code\/lib\/monaco-editor\/[\d.]+\/min\/vs\1/g

/** Runtime files with CDN URLs: the engine, its globals and engine-ext. */
const isLocalized = (route: string) =>
  /^runtime\/(vendor|engine-ext)\/.+\.(js|css)$/.test(route)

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
 * The plugins of a designer app: the page globals, CDN URLs localized and
 * the runtime files served by the dev server and, in development mode, by
 * the preview server (straight from the packages, with page reloads); copied
 * into the output by production builds.
 */
export function designerRuntime({
  root,
  files,
  isPublished,
  dev,
}: DesignerRuntimeOptions): Plugin[] {
  // The fonts, images and icon scripts the engine, its plugins and the
  // setters load from alicdn are kept in `public/vendor`
  const vendored = new Set(readdirSync(resolve(root, 'public/vendor')))
  const localize = (code: string) =>
    code
      .replace(CDN_MONACO, '(location.origin + "/runtime/monaco/vs")')
      .replace(
        /(?:https?:)?\/\/[\w.-]*alicdn\.com\/[^\s"'`()]*?\/([^/\s"'`()?#]+)(?=[\s"'`()?#])/g,
        (url, name: string) => (vendored.has(name) ? `/vendor/${name}` : url),
      )
  // Written by a development build once its files are written
  const buildStamp = resolve(root, 'dist/.build-stamp')

  const localizeModule = {
    name: 'designer:localize',
    transform(code: string) {
      return code.includes('alicdn.com') ? localize(code) : null
    },
  }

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
    const route = Object.keys(files).find(
      (key) => file === files[key] || file.startsWith(`${files[key]}${sep}`),
    )
    if (route && isLocalized(route)) {
      res.end(localize(readFileSync(file, 'utf8')))
    } else {
      createReadStream(file).pipe(res)
    }
  }

  return [
    globals(DESIGNER_GLOBALS, { prebundle: true }),
    {
      ...localizeModule,
      // Also the pre-bundled dependencies
      config: () => ({
        optimizeDeps: { rolldownOptions: { plugins: [localizeModule] } },
      }),
    },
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
          if (isLocalized(route)) {
            await writeFile(target, localize(await readFile(source, 'utf8')))
            continue
          }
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
