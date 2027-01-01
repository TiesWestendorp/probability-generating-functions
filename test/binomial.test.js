const { PGF } = require('../lib/probability-generating-functions')

describe('binomial', () => {
  test('is a bernoulli distribution for trials equal to 1 (1/2)', () => {
    expect(PGF.binomial(0.5, 1)).toEqual(PGF.bernoulli(0.5))
  })
  
  test('is a bernoulli distribution for trials equal to 1 (2/2)', () => {
    expect(PGF.binomial(0.75, 1)).toEqual(PGF.bernoulli(0.75))
  })

  test('for higher trial counts it creates a bell curve', () => {
    expect(PGF.binomial(0.5, 2)).toEqual(new PGF([0.25, 0.5, 0.25]))
  })
})
