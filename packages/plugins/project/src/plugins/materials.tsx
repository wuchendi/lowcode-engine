import { AppstoreAddOutlined, DeleteOutlined } from '@ant-design/icons'
import type {
  IPublicApiMaterial,
  IPublicModelPluginContext,
} from '@cdlab996/lowcode-types'
import { Button, Input, message } from 'antd'
import React, { useState } from 'react'
import { i18nTitle, intl } from '../locale'
import { fetchMaterialAssets, MaterialError } from '../utils/materials'

/** The URLs by the material API of their engine */
const urls = new WeakMap<IPublicApiMaterial, string[]>()

/** `assets.json` URLs of the materials added to the project (saved with it). */
export const projectMaterials = (material: IPublicApiMaterial) =>
  urls.get(material) ?? []

/** Loads a material into the designer (components pane and canvas). */
export async function loadMaterial(material: IPublicApiMaterial, url: string) {
  const assets = await fetchMaterialAssets(url)
  await material.loadIncrementalAssets(assets)
}

/**
 * Loads the materials a saved project uses; one that fails is reported and
 * kept in the list.
 */
export async function restoreMaterials(
  material: IPublicApiMaterial,
  saved: string[] = [],
) {
  urls.set(material, saved)
  for (const url of saved) {
    try {
      await loadMaterial(material, url)
    } catch (error) {
      console.error(error)
      message.error(intl('MaterialLoadFailed', { url }))
    }
  }
}

function MaterialsPane({
  ctx: { material },
}: {
  ctx: IPublicModelPluginContext
}) {
  const [list, setList] = useState(() => projectMaterials(material))
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const refresh = () => setList([...projectMaterials(material)])

  const add = async () => {
    const next = url.trim()
    if (!next) return
    if (projectMaterials(material).includes(next)) {
      message.warning(intl('MaterialAdded'))
      return
    }
    setLoading(true)
    try {
      await loadMaterial(material, next)
      urls.set(material, [...projectMaterials(material), next])
      setUrl('')
      refresh()
      message.success(intl('MaterialLoaded'))
    } catch (error) {
      message.error(
        error instanceof MaterialError && error.reason === 'invalid'
          ? intl('MaterialInvalid')
          : intl('MaterialLoadFailed', { url: next }),
      )
    } finally {
      setLoading(false)
    }
  }

  const remove = (item: string) => {
    urls.set(
      material,
      projectMaterials(material).filter((u) => u !== item),
    )
    refresh()
    // The engine keeps loaded components until the designer reloads
    message.info(intl('MaterialRemoved'))
  }

  return (
    <div className="lowcode-materials-pane tw:px-4 tw:py-3">
      <p className="tw:mt-0 tw:mb-2 tw:text-xs tw:text-text">
        {intl('MaterialsHint')}
      </p>
      <Input
        placeholder="https://…/assets.json"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        onPressEnter={() => void add()}
      />
      <Button
        block
        type="primary"
        className="tw:mt-2 tw:mb-3"
        loading={loading}
        onClick={() => void add()}
      >
        {intl('AddMaterial')}
      </Button>
      {list.length === 0 ? (
        <p className="tw:text-xs tw:text-text-light">{intl('NoMaterials')}</p>
      ) : (
        <ul className="tw:m-0 tw:list-none tw:p-0">
          {list.map((item) => (
            <li
              key={item}
              title={item}
              className="tw:flex tw:items-center tw:gap-1.5 tw:py-1 tw:text-xs"
            >
              <AppstoreAddOutlined />
              <span className="tw:flex-1 tw:truncate">{item}</span>
              <DeleteOutlined
                title={intl('RemoveMaterial')}
                className="tw:cursor-pointer tw:text-text-light tw:hover:text-brand"
                onClick={() => remove(item)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Left panel adding materials by the URL of their assets.json. */
const MaterialsPlugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    const pane = ctx.skeleton.add({
      area: 'leftArea',
      type: 'PanelDock',
      name: 'materialsPane',
      content: () => <MaterialsPane ctx={ctx} />,
      props: {
        align: 'top',
        icon: <AppstoreAddOutlined />,
        description: i18nTitle('物料', 'Materials'),
      },
      panelProps: { width: '280px', title: i18nTitle('物料', 'Materials') },
    })
    pane?.disable?.()
    ctx.project.onSimulatorRendererReady(() => pane?.enable?.())
  },
})

MaterialsPlugin.pluginName = 'MaterialsPlugin'

export default MaterialsPlugin
