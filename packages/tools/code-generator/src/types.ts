export type VueVersion = 2 | 3

/** A component of a library. */
export interface LibraryExport {
  package: string
  exportName: string
  subName?: string
}

/** A component standing for the exports of a library that `exportProp` names. */
export interface NamedExport {
  package: string
  exportProp: string
  exportNames: string[]
}

/** How generated code imports the components of a material (see the material builder). */
export interface CodegenManifest {
  exports: Record<string, LibraryExport | NamedExport>
  styles: string[]
  dependencies: Record<string, string>
}

/** A package of the designer assets, with its code generation manifest. */
export interface MaterialPackage {
  package: string
  codegen?: CodegenManifest
}

/** Framework of the generated project: Vue (2.7 or 3) or React. */
export type FrameworkOptions =
  | { framework: 'vue'; vue: VueVersion }
  | { framework: 'react' }

export type GenerateOptions = FrameworkOptions & {
  /** Material packages: their manifests map components to library imports. */
  packages: MaterialPackage[]
  /** Name of the generated package. */
  name?: string
  /** Format the files with prettier. */
  format?: boolean
}

export interface GeneratedProject {
  /** File path -> content. */
  files: Record<string, string>
  /** What could not be exported as is. */
  warnings: string[]
}
