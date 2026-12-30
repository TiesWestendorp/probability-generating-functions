const { PGF } = require('../lib/probability-generating-functions')

describe('expectedValue', () => {
  test('the expected value of a constant is just the constant', () => {
    expect(PGF.constant(10).expectedValue()).toEqual(10)
  })
  
  test('the expected value of a die is just the average of its results', () => {
    expect(PGF.die(6).expectedValue()).toEqual(3.5)
  })

  test('the expected value of a sum of two die is just the sum of their expected values', () => {
    expect(PGF.die(4).add(PGF.die(4)).expectedValue()).toEqual(5)
  })
})
