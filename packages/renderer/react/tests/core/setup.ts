vi.mock('lodash', async (importOriginal) => {
  // lodash is CommonJS: its functions are on the default export
  const original: any = ((await importOriginal()) as any).default
  const lodash = {
    ...original,
    debounce:
      (fn) =>
      (...args: any[]) =>
        fn.apply(this, args),
    throttle:
      (fn) =>
      (...args: any[]) =>
        fn.apply(this, args),
  }
  return { default: lodash, ...lodash }
})

export const mockConsoleWarn = vi.fn()
console.warn = mockConsoleWarn

// Development React: `act` (React 19 has it in development builds only)
process.env.NODE_ENV = 'test'
