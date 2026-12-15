import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicModelDragObject,
  IPublicModelDragon,
  IPublicModelLocateEvent,
  IPublicModelNode,
  IPublicModelSensor,
  IPublicTypeDragNodeObject,
  IPublicTypeDragObject,
} from '@cdlab996/lowcode-types'
import {
  cursor,
  isDragNodeObject,
  setNativeSelection,
} from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { INode } from '../document'
import type { ISimulatorHost } from '../simulator'
import { isSimulatorHost } from '../simulator'
import { makeEventsHandler } from '../utils/misc'
import type { IDesigner } from './designer'

/** What can be dragged: the shell's drag objects or the designer's own nodes. */
export type IDragObjectInput =
  | IPublicModelDragObject
  | IPublicTypeDragObject
  | IPublicTypeDragNodeObject<INode>

export interface ILocateEvent extends IPublicModelLocateEvent {
  readonly type: 'LocateEvent'

  /**
   * Active sensor
   */
  sensor?: IPublicModelSensor
}

export function isLocateEvent(e: any): e is ILocateEvent {
  return e && e.type === 'LocateEvent'
}

const SHAKE_DISTANCE = 4

/**
 * mouse shake check
 */
export function isShaken(
  e1: MouseEvent | DragEvent,
  e2: MouseEvent | DragEvent,
): boolean {
  if ((e1 as any).shaken) {
    return true
  }
  if (e1.target !== e2.target) {
    return true
  }
  return (
    Math.pow(e1.clientY - e2.clientY, 2) +
      Math.pow(e1.clientX - e2.clientX, 2) >
    SHAKE_DISTANCE
  )
}

export function isInvalidPoint(e: any, last: any): boolean {
  return (
    e.clientX === 0 &&
    e.clientY === 0 &&
    last &&
    (Math.abs(last.clientX - e.clientX) > 5 ||
      Math.abs(last.clientY - e.clientY) > 5)
  )
}

export function isSameAs(
  e1: MouseEvent | DragEvent,
  e2: MouseEvent | DragEvent,
): boolean {
  return e1.clientY === e2.clientY && e1.clientX === e2.clientX
}

export function setShaken(e: any) {
  e.shaken = true
}

function isDragEvent(e: any): e is DragEvent {
  return e?.type?.startsWith('drag')
}

/**
 * Drag-on drag engine
 */
export class Dragon implements IPublicModelDragon<INode, ILocateEvent> {
  private sensors: IPublicModelSensor[] = []

  private nodeInstPointerEvents: boolean

  key = Math.random()

  /**
   * current active sensor, can be used to highlight the sensing area
   */
  private readonly _activeSensor = shallowRef<IPublicModelSensor | undefined>()

  get activeSensor(): IPublicModelSensor | undefined {
    return this._activeSensor.value
  }

  private readonly _dragging = shallowRef(false)

  private readonly _canDrop = shallowRef(false)

  get dragging(): boolean {
    return this._dragging.value
  }

  viewName: string | undefined

  emitter: IEventBus = createModuleEventBus('Dragon')

  /** Ends the drag in progress, nowhere */
  private cancel?: () => void

  constructor(readonly designer: IDesigner) {
    this.viewName = designer.viewName
  }

  /**
   * Quick listen a shell(container element) drag behavior
   * @param shell container element
   * @param boost boost got a drag object
   */
  from(shell: Element, boost: (e: MouseEvent) => IDragObjectInput | null) {
    const mousedown = (e: MouseEvent) => {
      // ESC or RightClick
      if (e.which === 3 || e.button === 2) {
        return
      }

      // Get a new node to be dragged
      const dragObject = boost(e)
      if (!dragObject) {
        return
      }

      this.boost(dragObject, e)
    }
    shell.addEventListener('mousedown', mousedown as any)
    return () => {
      shell.removeEventListener('mousedown', mousedown as any)
    }
  }

  /**
   * boost your dragObject for dragging(flying)
   *
   * @param dragObject the drag object
   * @param boostEvent the event that starts the drag
   */
  boost(
    input: IDragObjectInput,
    boostEvent: MouseEvent | DragEvent,
    fromRglNode?: INode | IPublicModelNode,
  ) {
    // read through the model shape: nodes and data are checked before use
    const dragObject = input as IPublicModelDragObject
    const { designer } = this
    const masterSensors = this.getMasterSensors()
    const handleEvents = makeEventsHandler(boostEvent, masterSensors)
    const newBie = !isDragNodeObject(dragObject)
    const forceCopyState =
      isDragNodeObject(dragObject) &&
      dragObject.nodes.some((node) => node?.isSlotNode)
    const isBoostFromDragAPI = isDragEvent(boostEvent)
    let lastSensor: IPublicModelSensor | undefined

    this._dragging.value = false

    const getRGL = (
      e: MouseEvent | DragEvent,
    ): { isRGL?: boolean; rglNode?: IPublicModelNode | null } => {
      const locateEvent = createLocateEvent(e)
      const sensor = chooseSensor(locateEvent)
      if (!sensor || !sensor.getNodeInstanceFromElement) return {}
      const nodeInst = sensor.getNodeInstanceFromElement(e.target as Element)
      return nodeInst?.node?.getRGL() || {}
    }

    const checkesc = (e: KeyboardEvent) => {
      if (e.keyCode === 27) {
        cancel()
        // the button is still held
        ignoreClick()
      }
    }

    let copy = false
    const checkcopy = (e: MouseEvent | DragEvent | KeyboardEvent) => {
      /* istanbul ignore next */
      if (isDragEvent(e) && e.dataTransfer) {
        if (newBie || forceCopyState) {
          e.dataTransfer.dropEffect = 'copy'
        }
        return
      }
      if (newBie) {
        return
      }

      if (e.altKey || e.ctrlKey) {
        copy = true
        this.setCopyState(true)
        /* istanbul ignore next */
        if (isDragEvent(e) && e.dataTransfer) {
          e.dataTransfer.dropEffect = 'copy'
        }
      } else {
        copy = false
        if (!forceCopyState) {
          this.setCopyState(false)
          /* istanbul ignore next */
          if (isDragEvent(e) && e.dataTransfer) {
            e.dataTransfer.dropEffect = 'move'
          }
        }
      }
    }

    let lastArrive: any
    // locate where the mouse is, when it has moved
    const arrive = (e: MouseEvent | DragEvent): ILocateEvent | undefined => {
      // only the drag API sends points of nowhere
      if (isBoostFromDragAPI && isInvalidPoint(e, lastArrive)) return

      const moved =
        !lastArrive || e.view !== lastArrive.view || !isSameAs(e, lastArrive)
      lastArrive = e
      if (!moved) return

      const { isRGL, rglNode } = getRGL(e)
      const locateEvent = createLocateEvent(e)
      const sensor = chooseSensor(locateEvent)

      /* istanbul ignore next */
      if (isRGL) {
        // Prevent the dragged element from blocking events
        const nodeInst = dragObject.nodes![0]!.getDOMNode()
        if (nodeInst && nodeInst.style) {
          this.nodeInstPointerEvents = true
          nodeInst.style.pointerEvents = 'none'
        }
        // Native drag
        this.emitter.emit('rgl.sleeping', false)
        if (fromRglNode && fromRglNode.id === rglNode!.id) {
          designer.clearLocation()
          this.clearState()
          return locateEvent
        }
        this._canDrop.value = !!sensor?.locate(locateEvent)
        if (this._canDrop.value) {
          this.emitter.emit('rgl.add.placeholder', {
            rglNode,
            fromRglNode,
            node: locateEvent.dragObject?.nodes![0],
            event: e,
          })
          designer.clearLocation()
          this.clearState()
          return locateEvent
        }
      } else {
        this._canDrop.value = false
        this.emitter.emit('rgl.remove.placeholder')
        this.emitter.emit('rgl.sleeping', true)
      }
      if (!sensor?.locate(locateEvent)) {
        designer.clearLocation()
      }
      return locateEvent
    }

    const drag = (e: MouseEvent | DragEvent) => {
      // FIXME: donot setcopy when: newbie & no location
      checkcopy(e)
      const locateEvent = arrive(e)
      if (locateEvent) {
        this.emitter.emit('drag', locateEvent)
      }
    }

    const dragstart = () => {
      this._dragging.value = true
      setShaken(boostEvent)
      const locateEvent = createLocateEvent(boostEvent)
      if (newBie || forceCopyState) {
        this.setCopyState(true)
      } else {
        chooseSensor(locateEvent)
      }
      this.setDraggingState(true)
      // ESC cancel drag
      if (!isBoostFromDragAPI) {
        handleEvents((doc) => {
          doc.addEventListener('keydown', checkesc, true)
        })
      }

      this.emitter.emit('dragstart', locateEvent)
    }

    // route: drag-move
    const move = (e: MouseEvent | DragEvent) => {
      /* istanbul ignore next */
      if (isBoostFromDragAPI) {
        e.preventDefault()
      } else if (e.buttons === 0) {
        // the mouse was released where no document listens
        cancel()
        return
      }
      if (this._dragging.value) {
        // process dragging
        drag(e)
        return
      }

      // first move check is shaken
      if (isShaken(boostEvent, e)) {
        // is shaken dragstart
        dragstart()
        drag(e)
      }
    }

    let didDrop = true
    /* istanbul ignore next */
    const drop = (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      didDrop = true
    }

    // the click that follows the release of a dragged thing is no click
    const ignoreClick = (released = false) => {
      const ignore = (e: Event) => {
        e.preventDefault()
        e.stopPropagation()
      }
      const off = () =>
        handleEvents((doc) => {
          doc.removeEventListener('click', ignore, true)
          doc.removeEventListener('mousedown', off, true)
          doc.removeEventListener('mouseup', offLater, true)
        })
      const offLater = () => {
        setTimeout(off)
      }
      handleEvents((doc) => {
        doc.addEventListener('click', ignore, true)
        doc.addEventListener('mousedown', off, true)
        doc.addEventListener('mouseup', offLater, true)
      })
      if (released) offLater()
    }

    // the drag ends where the mouse is released
    const release = (e: MouseEvent) => {
      if (this._dragging.value) {
        arrive(e)
        ignoreClick(true)
      }
      over(e)
    }

    // the drag ends nowhere
    const cancel = () => {
      designer.clearLocation()
      over()
    }
    this.cancel = cancel

    // end-tail drag process
    const over = (e?: any) => {
      this.cancel = undefined
      // Prevent the dragged element from blocking events
      if (this.nodeInstPointerEvents) {
        const nodeInst = dragObject.nodes![0]!.getDOMNode()
        if (nodeInst && nodeInst.style) {
          nodeInst.style.pointerEvents = ''
        }
        this.nodeInstPointerEvents = false
      }

      // Emit the drop event
      if (e) {
        const { isRGL, rglNode } = getRGL(e)
        /* istanbul ignore next */
        if (isRGL && this._canDrop.value && this._dragging.value) {
          const tarNode = dragObject.nodes![0]!
          if (rglNode!.id !== tarNode.id) {
            // Avoid an infinite loop
            this.emitter.emit('rgl.drop', {
              rglNode,
              node: tarNode,
            })
            const selection = designer.project.currentDocument?.selection
            selection?.select(tarNode.id)
          }
        }
      }

      // Remove the tile placeholder message
      this.emitter.emit('rgl.remove.placeholder')

      /* istanbul ignore next */
      if (e && isDragEvent(e)) {
        e.preventDefault()
      }
      if (lastSensor) {
        lastSensor.deactiveSensor()
      }
      /* istanbul ignore next */
      if (isBoostFromDragAPI) {
        if (!didDrop) {
          designer.clearLocation()
        }
      } else {
        this.setNativeSelection(true)
      }
      this.clearState()

      let exception: unknown
      if (this._dragging.value) {
        this._dragging.value = false
        try {
          this.emitter.emit('dragend', { dragObject, copy })
        } catch (ex) /* istanbul ignore next */ {
          exception = ex
        }
      }
      designer.clearLocation()

      handleEvents((doc) => {
        /* istanbul ignore next */
        if (isBoostFromDragAPI) {
          doc.removeEventListener('dragover', move, true)
          doc.removeEventListener('dragend', over, true)
          doc.removeEventListener('drop', drop, true)
        } else {
          doc.removeEventListener('mousemove', move, true)
          doc.removeEventListener('mouseup', release, true)
        }
        doc.removeEventListener('mousedown', cancel, true)
        doc.removeEventListener('keydown', checkesc, true)
        doc.removeEventListener('keydown', checkcopy, false)
        doc.removeEventListener('keyup', checkcopy, false)
      })
      /* istanbul ignore next */
      if (exception) {
        throw exception
      }
    }

    // create drag locate event
    const createLocateEvent = (e: MouseEvent | DragEvent): ILocateEvent => {
      const evt: any = {
        type: 'LocateEvent',
        dragObject,
        target: e.target,
        originalEvent: e,
      }

      const sourceDocument = e.view?.document

      // event from current document
      if (!sourceDocument || sourceDocument === document) {
        evt.globalX = e.clientX
        evt.globalY = e.clientY
      } /* istanbul ignore next */ else {
        // event from simulator sandbox
        let srcSim: ISimulatorHost | undefined
        const lastSim =
          lastSensor && isSimulatorHost(lastSensor) ? lastSensor : null
        // check source simulator
        if (lastSim && lastSim.contentDocument === sourceDocument) {
          srcSim = lastSim
        } else {
          srcSim = masterSensors.find(
            (sim) => sim.contentDocument === sourceDocument,
          )
          if (!srcSim && lastSim) {
            srcSim = lastSim
          }
        }
        if (srcSim) {
          // transform point by simulator
          const g = srcSim.viewport.toGlobalPoint(e)
          evt.globalX = g.clientX
          evt.globalY = g.clientY
          evt.canvasX = e.clientX
          evt.canvasY = e.clientY
          evt.sensor = srcSim
        } else {
          // this condition will not happen, just make sure ts ok
          evt.globalX = e.clientX
          evt.globalY = e.clientY
        }
      }
      return evt
    }

    /* istanbul ignore next */
    const chooseSensor = (e: ILocateEvent) => {
      // this.sensors will change on dragstart
      const sensors: IPublicModelSensor[] = this.sensors.concat(
        masterSensors as IPublicModelSensor[],
      )
      const sensor =
        e.sensor && e.sensor.isEnter(e)
          ? e.sensor
          : sensors.find((s) => s.sensorAvailable && s.isEnter(e))
      if (sensor !== lastSensor) {
        if (lastSensor) {
          lastSensor.deactiveSensor()
        }
        lastSensor = sensor
      }
      e.sensor = sensor
      sensor?.fixEvent(e)
      this._activeSensor.value = sensor
      return sensor
    }

    /* istanbul ignore next */
    if (isDragEvent(boostEvent)) {
      const { dataTransfer } = boostEvent

      if (dataTransfer) {
        dataTransfer.effectAllowed = 'all'

        try {
          dataTransfer.setData('application/json', '{}')
        } catch (ex) {
          // ignore
        }
      }

      dragstart()
    } else {
      this.setNativeSelection(false)
    }

    handleEvents((doc) => {
      /* istanbul ignore next */
      if (isBoostFromDragAPI) {
        doc.addEventListener('dragover', move, true)
        // dragexit
        didDrop = false
        doc.addEventListener('drop', drop, true)
        doc.addEventListener('dragend', over, true)
      } else {
        doc.addEventListener('mousemove', move, true)
        doc.addEventListener('mouseup', release, true)
      }
      doc.addEventListener('mousedown', cancel, true)
    })

    // future think: drag things from browser-out or a iframe-pane

    if (!newBie && !isBoostFromDragAPI) {
      handleEvents((doc) => {
        doc.addEventListener('keydown', checkcopy, false)
        doc.addEventListener('keyup', checkcopy, false)
      })
    }
  }

  /* istanbul ignore next */
  private getMasterSensors(): ISimulatorHost[] {
    return Array.from(
      new Set(
        this.designer.project.documents
          .map((doc) => {
            if (doc.active && doc.simulator?.sensorAvailable) {
              return doc.simulator
            }
            return null
          })
          .filter(Boolean) as any,
      ),
    )
  }

  private getSimulators() {
    return new Set(this.designer.project.documents.map((doc) => doc.simulator))
  }

  // #region ======== drag and drop helpers ============
  private setNativeSelection(enableFlag: boolean) {
    setNativeSelection(enableFlag)
    this.getSimulators().forEach((sim) => {
      sim?.setNativeSelection(enableFlag)
    })
  }

  /**
   * Set the dragging state
   */
  private setDraggingState(state: boolean) {
    cursor.setDragging(state)
    this.getSimulators().forEach((sim) => {
      sim?.setDraggingState(state)
    })
  }

  /**
   * Set the copy state
   */
  private setCopyState(state: boolean) {
    cursor.setCopy(state)
    this.getSimulators().forEach((sim) => {
      sim?.setCopyState(state)
    })
  }

  /**
   * Clear all states: dragging and copy
   */
  private clearState() {
    cursor.release()
    this.getSimulators().forEach((sim) => {
      sim?.clearState()
    })
  }
  // #endregion

  dispose() {
    this.cancel?.()
  }

  /**
   * Add a drop sensor
   */
  addSensor(sensor: any) {
    this.sensors.push(sensor)
  }

  /**
   * Remove a drop sensor
   */
  removeSensor(sensor: any) {
    const i = this.sensors.indexOf(sensor)
    if (i > -1) {
      this.sensors.splice(i, 1)
    }
  }

  onDragstart(func: (e: ILocateEvent) => any) {
    this.emitter.on('dragstart', func)
    return () => {
      this.emitter.removeListener('dragstart', func)
    }
  }

  onDrag(func: (e: ILocateEvent) => any) {
    this.emitter.on('drag', func)
    return () => {
      this.emitter.removeListener('drag', func)
    }
  }

  onDragend(
    func: (x: { dragObject: IPublicModelDragObject; copy: boolean }) => any,
  ) {
    this.emitter.on('dragend', func)
    return () => {
      this.emitter.removeListener('dragend', func)
    }
  }
}

export interface IDragon extends Dragon {}
