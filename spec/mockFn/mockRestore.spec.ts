import { describe, it, expect, vi, afterEach } from 'vitest'

const calculator = {
  add(a: number, b: number) {
    return a + b
  }
}

describe('mockRestore', () => {
  it('spnOnで差し替えたメソッドを元に戻す', () => {
    const spy = vi.spyOn(calculator, 'add').mockReturnValue(100)

    expect(calculator.add(1, 2)).toBe(100)
    expect(spy).toHaveBeenCalledTimes(1)

    spy.mockRestore()

    expect(calculator.add(1, 2)).toBe(3)
  })
})