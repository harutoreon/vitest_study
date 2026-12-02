import { describe, it, expect, vi, beforeEach } from 'vitest'

const fetchUser = vi.fn().mockReturnValue({ id: 1, name: 'Taro' })

describe('fetchUser', () => {
  beforeEach(() => {
    fetchUser.mockClear()
  })

  it('1 回呼ばれる', () => {
    fetchUser()
    expect(fetchUser).toHaveBeenCalledTimes(1)
  })

  it('前のテストの呼び出しは残っていない', () => {
    expect(fetchUser).not.toHaveBeenCalled()
    expect(fetchUser()).toEqual({ id: 1, name: 'Taro' })
  })
})