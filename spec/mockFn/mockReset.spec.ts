import { describe, it, expect, vi } from 'vitest'

describe('mockReset', () => {
  it('mockReset の挙動', () => {
    const fn = vi.fn((x: number) => x * 2)

    fn.mockReturnValue(100)
    fn(1)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn(1)).toBe(100)

    fn.mockReset()

    expect(fn).toHaveBeenCalledTimes(0)
    expect(fn(3)).toBe(6)
  })
})
