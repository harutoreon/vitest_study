import { describe, it, expect } from 'vitest'

describe('toBeDefined', () => {
  it('undefined でなければ成功する', () => {
    expect(1).toBeDefined()
    expect('').toBeDefined()
    expect(0).toBeDefined()
    expect(false).toBeDefined()
    expect(null).toBeDefined()
  })
  
  it('undefined なら失敗する', () => {
    expect(undefined).not.toBeDefined()
  })

  it('オブジェクトのプロパティや、関数の戻り値の存在確認', () => {
    const user = { id: 1, name: 'Taro' }

    expect(user.id).toBeDefined()
  })
})
