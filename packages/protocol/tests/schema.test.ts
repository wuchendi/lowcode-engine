import { describe, expect, it } from 'vitest'
import { fileClassNameOf } from '../src'

describe('fileClassNameOf', () => {
  it('is the kebab-case class name of a root file name', () => {
    expect(fileClassNameOf(undefined)).toBe(undefined)
    expect(fileClassNameOf('')).toBe(undefined)
    expect(fileClassNameOf('FileName')).toBe('lce-file-name')
    expect(fileClassNameOf('Page1_abc')).toBe('lce-page1_abc')
    expect(fileClassNameOf('home')).toBe('lce-home')
  })
})
