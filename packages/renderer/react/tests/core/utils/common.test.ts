import {
  capitalizeFirstLetter,
  forEach,
  getI18n,
  getValue,
  isFileSchema,
  isVariable,
  parseData,
  parseExpression,
  parseThisRequiredExpression,
  transformArrayToMap,
  transformStringToFunction,
} from '../../../src/core/utils/common'
import logger from '../../../src/core/utils/logger'

describe('test isFileSchema ', () => {
  it('should be false when invalid schema is passed', () => {
    expect(isFileSchema({ xxxName: 'Button' })).toBeFalsy()
    expect(isFileSchema([{ componentName: 'Page' }])).toBeFalsy()
  })
  it('should be true only when schema with root named Page || Block || Component is passed', () => {
    expect(isFileSchema({ componentName: 'Page', props: {} })).toBeTruthy()
    expect(isFileSchema({ componentName: 'Page' })).toBeTruthy()
    expect(isFileSchema({ componentName: 'Block', props: {} })).toBeTruthy()
    expect(isFileSchema({ componentName: 'Component', props: {} })).toBeTruthy()
    expect(isFileSchema({ componentName: 'Button', props: {} })).toBeFalsy()
  })
})

describe('test getValue ', () => {
  it('should check params', () => {
    expect(getValue(null, 'somePath')).toStrictEqual({})
    expect(getValue(undefined, 'somePath')).toStrictEqual({})
    // array is not valid input, return default
    expect(getValue([], 'somePath')).toStrictEqual({})
    expect(getValue([], 'somePath', 'aaa')).toStrictEqual('aaa')
    expect(getValue([1, 2, 3], 'somePath', 'aaa')).toStrictEqual('aaa')

    expect(getValue({}, 'somePath')).toStrictEqual({})
    expect(getValue({}, 'somePath', 'default')).toStrictEqual('default')
  })
  it('should work normally', () => {
    // single segment path
    expect(getValue({ a: 'aValue' }, 'a')).toStrictEqual('aValue')
    expect(getValue({ a: 'aValue', f: null }, 'f')).toBeNull()
    expect(getValue({ a: { b: 'bValue' } }, 'a.b')).toStrictEqual('bValue')
    expect(
      getValue({ a: { b: 'bValue', c: { d: 'dValue' } } }, 'a.c.d'),
    ).toStrictEqual('dValue')
    expect(
      getValue({ a: { b: 'bValue', c: { d: 'dValue' } } }, 'e'),
    ).toStrictEqual({})
  })
})

describe('test getI18n ', () => {
  it('should work', () => {
    const messages = {
      'zh-CN': {
        key1: '啊啊啊',
        key2: '哈哈哈',
      },
    }
    expect(getI18n('keyString', {}, 'zh-CN')).toStrictEqual('')
    expect(getI18n('keyString', {}, 'zh-CN', null)).toStrictEqual('')
    expect(getI18n('keyString', {}, 'en-US', messages)).toStrictEqual('')
    expect(getI18n('key3', {}, 'zh-CN', messages)).toStrictEqual('')
  })
})

describe('test transformArrayToMap ', () => {
  it('should work', () => {
    expect(transformArrayToMap([])).toStrictEqual({})
    expect(transformArrayToMap('not a array')).toStrictEqual({})
    expect(transformArrayToMap({ 'not Array': 1 })).toStrictEqual({})

    let mockArray = [
      {
        name: 'jack',
        age: 2,
      },
      {
        name: 'jack',
        age: 20,
      },
    ]
    // test override
    expect(transformArrayToMap(mockArray, 'name', true).jack.age).toBe(20)
    expect(transformArrayToMap(mockArray, 'name').jack.age).toBe(20)
    expect(transformArrayToMap(mockArray, 'name', false).jack.age).toBe(2)

    mockArray = [
      {
        name: 'jack',
        age: 2,
      },
      {
        name: 'rose',
        age: 20,
      },
    ]
    // normal case
    expect(transformArrayToMap(mockArray, 'name').jack.age).toBe(2)
    expect(transformArrayToMap(mockArray, 'name').jack.name).toBe('jack')
    expect(transformArrayToMap(mockArray, 'name').rose.age).toBe(20)
    // key not exists
    expect(transformArrayToMap(mockArray, 'nameEn')).toStrictEqual({})
  })
})

describe('test transformStringToFunction ', () => {
  it('should work', () => {
    const mockFun = vi.fn()
    expect(transformStringToFunction(mockFun)).toBe(mockFun)
    expect(transformStringToFunction(111)).toBe(111)

    let mockFnStr = 'function(){return 111;}'
    let fn = transformStringToFunction(mockFnStr)
    expect(fn()).toBe(111)

    mockFnStr = '() => { return 222; }'
    fn = transformStringToFunction(mockFnStr)
    expect(fn()).toBe(222)

    mockFnStr = 'function getValue() { return 333; }'
    fn = transformStringToFunction(mockFnStr)
    expect(fn()).toBe(333)

    mockFnStr =
      'function getValue(aaa) {\
       return aaa; \
    }'
    fn = transformStringToFunction(mockFnStr)
    expect(fn(123)).toBe(123)
  })
})

describe('test isVariable ', () => {
  it('should work', () => {
    expect(isVariable(null)).toBeFalsy()
    expect(isVariable(undefined)).toBeFalsy()
    expect(isVariable([1, 2, 3])).toBeFalsy()
    expect(isVariable({})).toBeFalsy()
    expect(isVariable({ type: 'any other type' })).toBeFalsy()
    expect(isVariable({ type: 'variable' })).toBeTruthy()
  })
})

describe('test capitalizeFirstLetter ', () => {
  it('should work', () => {
    expect(capitalizeFirstLetter(null)).toBeNull()
    expect(capitalizeFirstLetter()).toBeUndefined()
    expect(capitalizeFirstLetter([1, 2, 3])).toStrictEqual([1, 2, 3])
    expect(capitalizeFirstLetter({ a: 1 })).toStrictEqual({ a: 1 })
    expect(capitalizeFirstLetter('')).toStrictEqual('')
    expect(capitalizeFirstLetter('a')).toStrictEqual('A')
    expect(capitalizeFirstLetter('abcd')).toStrictEqual('Abcd')
  })
})

describe('test forEach ', () => {
  it('should work', () => {
    const mockFn = vi.fn()

    forEach(null, mockFn)
    expect(mockFn).toBeCalledTimes(0)

    forEach(undefined, mockFn)
    expect(mockFn).toBeCalledTimes(0)

    forEach([1, 2, 3], mockFn)
    expect(mockFn).toBeCalledTimes(0)

    forEach('stringValue', mockFn)
    expect(mockFn).toBeCalledTimes(0)

    forEach({ a: 1, b: 2, c: 3 }, mockFn)
    expect(mockFn).toBeCalledTimes(3)

    const mockFn2 = vi.fn()
    forEach({ a: 1 }, mockFn2, { b: 'bbb' })
    expect(mockFn2).toHaveBeenCalledWith(1, 'a')

    let sum = 0
    const mockFn3 = function (value, key) {
      sum = value + this.b
    }
    forEach({ a: 1 }, mockFn3, { b: 10 })
    expect(sum).toEqual(11)
  })
})

describe('test parseExpression ', () => {
  it('can handle JSExpression', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'function (params) { return this.scopeValue + params.param1 + 5;}',
    }
    const result = parseExpression(mockExpression, { scopeValue: 1 })
    expect(result({ param1: 2 })).toBe(1 + 2 + 5)
  })

  it('[success] JSExpression handle without this use scopeValue', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'state',
    }
    const result = parseExpression(mockExpression, { state: 1 })
    expect(result).toBe(1)
  })

  it('[success] JSExpression handle without this use scopeValue', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'this.state',
    }
    const result = parseExpression(mockExpression, { state: 1 })
    expect(result).toBe(1)
  })
})

describe('test parseThisRequiredExpression', () => {
  it('can handle JSExpression', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'function (params) { return this.scopeValue + params.param1 + 5;}',
    }
    const result = parseThisRequiredExpression(mockExpression, {
      scopeValue: 1,
    })
    expect(result({ param1: 2 })).toBe(1 + 2 + 5)
  })

  it('[error] JSExpression handle without this use scopeValue', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'state.text',
    }
    const fn = (logger.error = vi.fn())
    parseThisRequiredExpression(mockExpression, { state: { text: 'text' } })
    expect(fn).toBeCalledWith(
      ' parseExpression.error',
      new ReferenceError('state is not defined'),
      { type: 'JSExpression', value: 'state.text' },
      { state: { text: 'text' } },
    )
  })

  it('[success] JSExpression handle without this use scopeValue', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'this.state',
    }
    const result = parseThisRequiredExpression(mockExpression, { state: 1 })
    expect(result).toBe(1)
  })
})

describe('test parseData ', () => {
  it('should work when isJSExpression === true', () => {
    const mockExpression = {
      type: 'JSExpression',
      value: 'function (params) { return this.scopeValue + params.param1 + 5;}',
    }
    const result = parseData(mockExpression, { scopeValue: 1 })
    expect(result({ param1: 2 })).toBe(1 + 2 + 5)
  })
  it('should work when isI18nData === true', () => {
    const mockI18n = {
      type: 'i18n',
      key: 'keyA',
    }
    const mockI18nFun = (key) => {
      return 'hahaha' + key
    }
    const result = parseData(mockI18n, { i18n: mockI18nFun })
    expect(result).toBe('hahahakeyA')
  })
  it('should work when schema is string', () => {
    expect(
      parseData(' this is a normal string, will be trimmed only '),
    ).toStrictEqual('this is a normal string, will be trimmed only')
  })

  it('should work when schema is array', () => {
    const mockData = [
      {
        type: 'i18n',
        key: 'keyA',
      },
      ' this is a normal string, will be trimmed only ',
    ]

    const mockI18nFun = (key) => {
      return 'hahaha' + key
    }
    const result = parseData(mockData, { i18n: mockI18nFun })

    expect(result[0]).toStrictEqual('hahahakeyA')
    expect(result[1]).toStrictEqual(
      'this is a normal string, will be trimmed only',
    )
  })
  it('should work when schema is function', () => {
    const mockFn = function () {
      return this.a
    }
    const result = parseData(mockFn, { a: 111 })
    expect(result()).toBe(111)
  })
  it('should work when schema is null or undefined', () => {
    expect(parseData(null)).toBe(null)
    expect(parseData(undefined)).toBe(undefined)
  })
  it('should work when schema is normal object', () => {
    expect(parseData({})).toStrictEqual({})
    const mockI18nFun = (key) => {
      return 'hahaha' + key
    }
    const result = parseData(
      {
        key1: {
          type: 'i18n',
          key: 'keyA',
        },
        key2: ' this is a normal string, will be trimmed only ',
        __privateKey: 'any value',
      },
      { i18n: mockI18nFun },
    )
    expect(result.key1).toStrictEqual('hahahakeyA')
    expect(result.key2).toStrictEqual(
      'this is a normal string, will be trimmed only',
    )
    expect(result.__privateKey).toBeUndefined()
  })
})
