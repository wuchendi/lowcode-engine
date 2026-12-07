import { expect, test } from 'vitest'
import type { AssetsInput } from '../src/assets'
import { createAssets } from '../src/assets'

const input = (overrides: Partial<AssetsInput> = {}): AssetsInput => ({
  assetsConfig: {},
  npmInfo: { package: '@scope/material', version: '1.2.3' },
  mode: 'production',
  library: 'Material',
  files: ['index.js', 'index.css'],
  metaFile: 'meta.js',
  relativePath: 'dist',
  minify: false,
  ...overrides,
})

const urls = (json: string) => {
  const assets = JSON.parse(json)
  return [
    ...assets.packages.at(-1).urls,
    assets.components.at(-1).url,
  ] as string[]
}

test('defaults to URLs relative to assets.json', () => {
  expect(urls(createAssets(input()))).toEqual([
    './index.js',
    './index.css',
    './meta.js',
  ])
})

test('uses an explicit baseUrl with the output directory appended', () => {
  const json = createAssets(
    input({
      assetsConfig: { baseUrl: 'https://cdn.example.test/{name}@{version}' },
    }),
  )
  expect(urls(json)).toEqual([
    'https://cdn.example.test/@scope/material@1.2.3/dist/index.js',
    'https://cdn.example.test/@scope/material@1.2.3/dist/index.css',
    'https://cdn.example.test/@scope/material@1.2.3/dist/meta.js',
  ])
})

test('falls back to relative URLs for a mode without a baseUrl entry', () => {
  const baseUrl = { staging: 'https://cdn.example.test/{name}' }
  expect(urls(createAssets(input({ assetsConfig: { baseUrl } })))).toEqual([
    './index.js',
    './index.css',
    './meta.js',
  ])
  expect(
    urls(createAssets(input({ assetsConfig: { baseUrl }, mode: 'staging' }))),
  ).toEqual([
    'https://cdn.example.test/@scope/material/dist/index.js',
    'https://cdn.example.test/@scope/material/dist/index.css',
    'https://cdn.example.test/@scope/material/dist/meta.js',
  ])
})

test('uses the dev server URL without the output directory', () => {
  const json = createAssets(
    input({
      assetsConfig: { baseUrl: 'https://cdn.example.test/{name}' },
      relativePath: '',
      localBaseUrl: 'http://127.0.0.1:9000',
    }),
  )
  expect(urls(json)).toEqual([
    'http://127.0.0.1:9000/index.js',
    'http://127.0.0.1:9000/index.css',
    'http://127.0.0.1:9000/meta.js',
  ])
})
