import type { PageEntry } from '../project'

/**
 * Versions written into generated React projects: React of the renderer's
 * major, the build tools as floors (see `VERSIONS` of the Vue projects).
 */
export const REACT_VERSIONS = {
  react: '^19.3.1',
  router: '^8.5.3',
  vite: '^8.0.0',
  pluginReact: '^6.3.0',
}

export interface ReactProjectInput {
  name: string
  pages: PageEntry[]
  dependencies: Record<string, string>
  styles: string[]
}

const sortKeys = (record: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(record).sort(([a], [b]) => a.localeCompare(b)),
  )

/** `package.json`, `vite.config.js`, `index.html` and `src/main.jsx`. */
export function reactProjectFiles(
  input: ReactProjectInput,
): Record<string, string> {
  const { pages } = input
  const withRouter = pages.length > 1
  const pkg = {
    name: input.name,
    version: '0.1.0',
    private: true,
    type: 'module',
    scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
    dependencies: sortKeys({
      react: REACT_VERSIONS.react,
      'react-dom': REACT_VERSIONS.react,
      ...(withRouter ? { 'react-router': REACT_VERSIONS.router } : {}),
      ...input.dependencies,
    }),
    devDependencies: sortKeys({
      vite: REACT_VERSIONS.vite,
      '@vitejs/plugin-react': REACT_VERSIONS.pluginReact,
    }),
  }
  return {
    'package.json': `${JSON.stringify(pkg, null, 2)}\n`,
    'vite.config.js': `import react from '@vitejs/plugin-react'\nimport { defineConfig } from 'vite'\n\nexport default defineConfig({\n  plugins: [react()],\n})\n`,
    'index.html': `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>${input.name}</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.jsx"></script>\n  </body>\n</html>\n`,
    'src/main.jsx': mainSource(pages, withRouter, input.styles),
    'README.md': `# ${input.name}\n\nGenerated from a LowCode Engine project (React 19).\n\n\`\`\`bash\npnpm install\npnpm dev\n\`\`\`\n`,
    // Material libraries may have build scripts that pnpm refuses to skip
    // silently
    'pnpm-workspace.yaml': 'strictDepBuilds: false\n',
  }
}

/** The entry: the routes of the pages (hash history), or the only page. */
function mainSource(pages: PageEntry[], withRouter: boolean, styles: string[]) {
  const lines = styles.map((style) => `import '${style}'`)
  lines.push(
    "import { StrictMode } from 'react'",
    "import { createRoot } from 'react-dom/client'",
  )
  if (withRouter) {
    lines.push("import { HashRouter, Route, Routes } from 'react-router'")
  }
  lines.push(
    ...pages.map((p) => `import ${p.component} from './pages/${p.name}.jsx'`),
    '',
  )
  if (withRouter) {
    const routes = [
      `<Route path="/" element={<${pages[0].component} />} />`,
      ...pages.map(
        (p) => `<Route path="/${p.name}" element={<${p.component} />} />`,
      ),
    ]
    lines.push(
      "createRoot(document.getElementById('root')).render(",
      '  <StrictMode>',
      '    <HashRouter>',
      '      <Routes>',
      ...routes.map((route) => `        ${route}`),
      '      </Routes>',
      '    </HashRouter>',
      '  </StrictMode>,',
      ')',
    )
  } else {
    lines.push(
      "createRoot(document.getElementById('root')).render(",
      '  <StrictMode>',
      `    <${pages[0].component} />`,
      '  </StrictMode>,',
      ')',
    )
  }
  return `${lines.join('\n')}\n`
}
