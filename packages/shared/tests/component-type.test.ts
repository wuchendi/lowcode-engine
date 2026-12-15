import { Component, createElement, forwardRef, memo } from 'react'
import { describe, expect, it } from 'vitest'
import { acceptsRef, isReactClass, isReactComponent } from '../src/react'

class ClassView extends Component {}
const FunctionView = () => null
const RefView = forwardRef(() => null)

describe('component types', () => {
  it.each([
    ['a class', ClassView, true, true, true],
    ['a function', FunctionView, false, true, false],
    ['forwardRef', RefView, false, true, true],
    ['memo of a function', memo(FunctionView), false, true, false],
    ['memo of a class', memo(ClassView), false, true, true],
    ['memo of forwardRef', memo(RefView), false, true, true],
    ['an element', createElement(FunctionView), false, false, false],
    ['an object', { prop: 'value' }, false, false, false],
    ['a string', 'div', false, false, false],
    ['null', null, false, false, false],
    ['undefined', undefined, false, false, false],
  ])('%s', (_, value, isClass, isComponent, hasRef) => {
    expect(isReactClass(value)).toBe(isClass)
    expect(isReactComponent(value)).toBe(isComponent)
    expect(acceptsRef(value)).toBe(hasRef)
  })
})
