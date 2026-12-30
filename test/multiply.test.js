const { PGF } = require('../lib/probability-generating-functions')

describe('multiply', () => {
  const d4 = PGF.die(4)

  test('multiplying by 0 yields the constant 0', () => {
    expect(d4.multiply(0)).toEqual(PGF.constant(0))
  })
  
  test('multiplying by 1 yields the PGF itself', () => {
    expect(d4.multiply(1)).toEqual(d4)
  })

  test('multiplying by 2 yields the sum with itself', () => {
    expect(d4.multiply(2)).toEqual(d4.add(d4))
  })
})
