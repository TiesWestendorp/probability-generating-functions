const { PGF } = require('../lib/probability-generating-functions')

describe('constant', () => {
  test('is simply 1 offset by the given amount (1/3)', () => {
    expect(PGF.constant(0)).toEqual(new PGF([1]))
  })
  
  test('is simply 1 offset by the given amount (2/3)', () => {
    expect(PGF.constant(1)).toEqual(new PGF([0, 1]))
  })

  test('is simply 5 offset by the given amount (3/3)', () => {
    expect(PGF.constant(5)).toEqual(new PGF([0, 0, 0, 0, 0, 1]))
  })
})
