import type { EitherOr } from '../../utils'
import type { IPublicTypeComponentSchema, IPublicTypeProjectSchema } from './'

/**
 * Describes a component package or an external resource
 * that the editor loads by default
 */
export type IPublicTypePackage = EitherOr<
  {
    /**
     * npm package name
     */
    package: string
    /**
     * Unique package id
     */
    id: string
    /**
     * Package version
     */
    version: string
    /**
     * CDN URLs of the bundled render-mode view, including js and css
     */
    urls?: string[] | any
    /**
     * CDN URLs of the bundled edit-mode view, including js and css
     */
    editUrls?: string[] | any
    /**
     * Global variable name when referenced as a global; same meaning as webpack output.library
     */
    library: string
    /**
     * @experimental
     *
     * TODO: proposal pending
     */
    async?: boolean
    /**
     * How this package is exported from another package
     */
    exportMode?: 'functionCall'
    /**
     * The window property this package is exported from
     */
    exportSourceLibrary?: any
    /**
     * Export name of the component description; window[exportName] returns the description object
     */
    exportName?: string
    /**
     * Low-code component schema
     */
    schema?: IPublicTypeProjectSchema<IPublicTypeComponentSchema>
  },
  'package',
  'id'
>
