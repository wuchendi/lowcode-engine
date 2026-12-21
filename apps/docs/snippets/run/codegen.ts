import type { AssetPackage } from '@cdlab996/lowcode-code-generator'
import {
  generateProject,
  materialPackages,
  toZip,
} from '@cdlab996/lowcode-code-generator'

export async function exportProject(schema: any, packages: AssetPackage[]) {
  const { files, warnings } = await generateProject(schema, {
    framework: 'react', // 或 { framework: 'vue', vue: 3 }
    packages: await materialPackages(packages),
    name: 'my-app',
    format: true,
  })
  for (const message of warnings) console.warn(message)
  return toZip(files)
}
