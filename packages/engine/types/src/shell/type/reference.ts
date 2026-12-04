import type { EitherOr } from '../../utils'

/**
 * Resource reference; an upgraded version of Npm
 */
export type IPublicTypeReference = EitherOr<
  {
    /**
     * Id of the referenced resource
     */
    id: string
    /**
     * Package name of the referenced resource
     */
    package: string
    /**
     * Property name in the exports of the referenced resource
     */
    exportName: string
    /**
     * Sub-object of exportName
     */
    subName: string
    /**
     * Main entry of the referenced resource
     */
    main?: string
    /**
     * Whether to read the property from the exports of the referenced resource
     */
    destructuring?: boolean
    /**
     * Resource version
     */
    version: string
  },
  'package',
  'id'
>
