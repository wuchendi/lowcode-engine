/**
 * A scope of things to release together: listeners, effects, timers.
 *
 * They are released in reverse order, as a later one may use an earlier one.
 */
export class Disposables {
  private releases = new Set<() => void>()

  private isDisposed = false

  get disposed(): boolean {
    return this.isDisposed
  }

  /**
   * Adds a release to the scope; a disposed scope runs it right away.
   *
   * @returns releases it now, and takes it out of the scope
   */
  add(release: () => unknown): () => void {
    const once = () => {
      if (this.releases.delete(once)) release()
    }
    this.releases.add(once)
    if (this.isDisposed) once()
    return once
  }

  /**
   * Releases everything. A release that throws does not stop the others; its
   * error is thrown at the end.
   */
  dispose(): void {
    if (this.isDisposed) return
    this.isDisposed = true
    const errors: unknown[] = []
    for (const release of [...this.releases].reverse()) {
      try {
        release()
      } catch (error) {
        errors.push(error)
      }
    }
    if (errors.length === 1) throw errors[0]
    if (errors.length > 1) throw new AggregateError(errors, 'Dispose failed')
  }
}
