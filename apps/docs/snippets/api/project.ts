import type { Engine } from '@cdlab996/lowcode-engine'
import type { ProjectSchema } from '@cdlab996/lowcode-types'
import { TransformStage } from '@cdlab996/lowcode-types'

declare const engine: Engine
declare const saved: ProjectSchema

// #region load
const { project } = engine

project.importSchema(saved)
project.openDocument('about') // fileName 是 about 的页面

const schema = project.exportSchema(TransformStage.Save)
localStorage.setItem('project', JSON.stringify(schema))
// #endregion load

// #region transducer
project.addPropsTransducer(
  (props) =>
    Object.fromEntries(
      Object.entries(props).filter(([, value]) => value !== ''),
    ),
  TransformStage.Save,
)
// #endregion transducer
