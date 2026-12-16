const queue = new Set<() => void>()
let flushing: Promise<void> | null = null

function flush() {
  // A job queued while flushing runs in the same flush
  for (const job of queue) {
    queue.delete(job)
    // The other jobs still run, now and later
    try {
      job()
    } catch (error) {
      console.error(error)
    }
  }
  flushing = null
}

/**
 * Runs `job` once in the next microtask, however often it is queued
 * before then.
 */
export function queueJob(job: () => void): void {
  queue.add(job)
  flushing ??= Promise.resolve().then(flush)
}

/** Resolves after the queued jobs have run. */
export function nextTick(): Promise<void> {
  return flushing ?? Promise.resolve()
}
