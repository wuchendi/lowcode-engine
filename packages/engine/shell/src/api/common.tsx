import {
  getConvertedExtraKey as innerGetConvertedExtraKey,
  getOriginalExtraKey as innerGetOriginalExtraKey,
} from '@cdlab996/lowcode-designer'
import {
  globalLocale,
  createIntl as innerCreateIntl,
  intl as innerIntl,
} from '@cdlab996/lowcode-engine-core'
import type {
  IPublicApiCommon,
  IPublicApiCommonUtils,
  IPublicTypeI18nData,
  IPublicTypeNodeSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransitionType } from '@cdlab996/lowcode-types'
import type { TransactionManager } from '@cdlab996/lowcode-utils'
import {
  getNodeSchemaById as innerGetNodeSchemaById,
  isFormEvent as innerIsFormEvent,
  isNodeSchema as innerIsNodeSchema,
} from '@cdlab996/lowcode-utils'
import type { ReactNode } from 'react'

class Utils implements IPublicApiCommonUtils {
  constructor(private readonly transactions: TransactionManager) {}

  isNodeSchema(data: any): data is IPublicTypeNodeSchema {
    return innerIsNodeSchema(data)
  }

  isFormEvent(e: KeyboardEvent | MouseEvent): boolean {
    return innerIsFormEvent(e)
  }

  getNodeSchemaById(
    schema: IPublicTypeNodeSchema,
    nodeId: string,
  ): IPublicTypeNodeSchema | undefined {
    return innerGetNodeSchemaById(schema, nodeId)
  }

  getConvertedExtraKey(key: string): string {
    return innerGetConvertedExtraKey(key)
  }

  getOriginalExtraKey(key: string): string {
    return innerGetOriginalExtraKey(key)
  }

  executeTransaction(
    fn: () => void,
    type: IPublicEnumTransitionType = IPublicEnumTransitionType.REPAINT,
  ): void {
    this.transactions.executeTransaction(fn, type)
  }

  createIntl(instance: string | object): {
    intlNode(id: string, params?: object): ReactNode
    intl(id: string, params?: object): string
    getLocale(): string
    setLocale(locale: string): void
  } {
    return innerCreateIntl(instance)
  }

  intl(data: IPublicTypeI18nData | string, params?: object): any {
    return innerIntl(data, params)
  }

  getLocale(): string {
    return globalLocale.getLocale()
  }

  setLocale(locale: string): void {
    globalLocale.setLocale(locale)
  }

  onChangeLocale(fn: (locale: string) => void): () => void {
    return globalLocale.onChangeLocale(fn)
  }
}

export class Common implements IPublicApiCommon {
  private readonly __utils: Utils

  constructor(transactions: TransactionManager) {
    this.__utils = new Utils(transactions)
  }

  get utils(): IPublicApiCommonUtils {
    return this.__utils
  }
}
