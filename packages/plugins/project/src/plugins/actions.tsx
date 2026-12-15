import { definePlugin } from '@cdlab996/lowcode-engine'
import { filterPackages } from '@cdlab996/lowcode-plugin-inject'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { Button, Modal, message } from 'antd'
import React from 'react'
import { intl } from '../locale'
import type { ProjectApis, ProjectOptions } from '../options'
import type { ProjectRecord, ProjectStorage } from '../utils/storage'
import {
  ProjectFileError,
  parseProjectFile,
  RUNTIME_LABELS,
  serializeProject,
} from '../utils/storage'
import { canvasLocale } from './canvas-locale'
import type { ProjectMaterials } from './materials'

/** The project being designed and the packages of its materials. */
async function currentProject(
  { material, project }: ProjectApis,
  { urls }: ProjectMaterials,
): Promise<ProjectRecord> {
  return {
    schema: project.exportSchema(IPublicEnumTransformStage.Save),
    packages: await filterPackages(material.getAssets()?.packages),
    ...(urls.length ? { materials: urls } : {}),
  }
}

/** Saves the project being designed into `storage`. */
export async function saveProject(
  engine: ProjectApis,
  storage: ProjectStorage,
  materials: ProjectMaterials,
) {
  await storage.save(await currentProject(engine, materials))
}

/**
 * Top bar buttons: save (also ⌘/Ctrl+S), export / import a project file,
 * reset to the sample, preview the current page.
 */
export function createActionsPlugin(
  options: ProjectOptions,
  storage: ProjectStorage,
  materials: ProjectMaterials,
) {
  const { runtime } = options
  const label = RUNTIME_LABELS[runtime]

  return definePlugin({
    name: 'ProjectActions',
    setup(ctx) {
      const save = () => saveProject(ctx, storage, materials)

      const preview = async () => {
        await save()
        const url = new URL('preview.html', window.location.href)
        for (const [key, value] of Object.entries(options.previewQuery ?? {})) {
          url.searchParams.set(key, value)
        }
        const page = ctx.project.currentDocument?.exportSchema(
          IPublicEnumTransformStage.Save,
        )?.fileName
        if (page) url.searchParams.set('page', page)
        url.searchParams.set('locale', canvasLocale())
        window.open(url)
      }

      const exportProject = async () => {
        const text = serializeProject(
          await currentProject(ctx, materials),
          runtime,
        )
        const url = URL.createObjectURL(
          new Blob([text], { type: 'application/json' }),
        )
        const link = document.createElement('a')
        link.href = url
        link.download = `lowcode-project-${runtime}.json`
        link.click()
        setTimeout(() => URL.revokeObjectURL(url))
      }

      /** Replaces the project with an exported one, then reloads the designer. */
      const importProject = async (file: File) => {
        let record: ProjectRecord
        try {
          record = parseProjectFile(await file.text(), runtime)
        } catch (error) {
          if (!(error instanceof ProjectFileError)) throw error
          message.error(
            error.reason === 'otherRuntime'
              ? intl('ProjectForOtherRuntime', {
                  runtime:
                    RUNTIME_LABELS[
                      error.runtime as keyof typeof RUNTIME_LABELS
                    ] ?? error.runtime,
                })
              : intl('InvalidProjectFile'),
          )
          return
        }
        Modal.confirm({
          centered: true,
          title: intl('ImportProject'),
          content: intl('ImportProjectConfirm'),
          okText: intl('Ok'),
          cancelText: intl('Cancel'),
          onOk: async () => {
            await storage.save(record)
            window.location.reload()
          },
        })
      }

      const chooseProjectFile = () => {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.json,application/json'
        input.onchange = () => {
          const file = input.files?.[0]
          if (file) importProject(file).catch((error) => console.error(error))
        }
        input.click()
      }

      const resetProject = () => {
        Modal.confirm({
          centered: true,
          title: intl('Reset'),
          content: intl('ResetConfirm', { runtime: label }),
          okText: intl('Ok'),
          cancelText: intl('Cancel'),
          onOk: async () => {
            await storage.clear()
            window.location.reload()
          },
        })
      }

      const run = (action: () => Promise<void>) => () => {
        action().catch((error) => console.error(error))
      }

      const { skeleton, hotkey } = ctx
      const button = (name: string, text: string, onClick: () => void) =>
        skeleton.add({
          name,
          area: 'topArea',
          type: 'Widget',
          props: { align: 'right' },
          content: <Button onClick={onClick}>{text}</Button>,
        })
      button(
        'saveProject',
        intl('SaveLocally'),
        run(async () => {
          await save()
          message.success(intl('SavedLocally'))
        }),
      )
      button('exportProject', intl('ExportProject'), run(exportProject))
      button('importProject', intl('ImportProject'), chooseProjectFile)
      button('resetProject', intl('Reset'), resetProject)
      button('previewProject', intl('Preview'), run(preview))

      // `mod`: ⌘ on macOS, Ctrl elsewhere (`command` is ⌘ only)
      hotkey.bind('mod+s', async (e) => {
        e.preventDefault()
        await save()
        message.success(intl('SavedLocally'))
      })
    },
  })
}
