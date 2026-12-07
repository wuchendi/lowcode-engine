/**
 * Exported content structure: a directory
 *
 * @export
 * @interface ResultDir
 */
export interface ResultDir {
  /**
   * Directory name; the root name defaults to .
   *
   * @type {string}
   * @memberof ResultDir
   */
  name: string
  /**
   * Subdirectories
   *
   * @type {ResultDir[]}
   * @memberof ResultDir
   */
  dirs: ResultDir[]
  /**
   * Files in the directory
   *
   * @type {ResultFile[]}
   * @memberof ResultDir
   */
  files: ResultFile[]
}

/**
 * Exported content: a file description
 *
 * @export
 * @interface ResultFile
 */
export interface ResultFile {
  /**
   * File name
   *
   * @type {string}
   * @memberof ResultFile
   */
  name: string
  /**
   * File extension, e.g. .js .less
   *
   * @type {string}
   * @memberof ResultFile
   */
  ext: string
  /**
   * File content
   *
   * @type {string}
   * @memberof ResultFile
   */
  content: string
}
