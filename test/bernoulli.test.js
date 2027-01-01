const { PGF } = require('../lib/probability-generating-functions')

describe('bernoulli', () => {
  test('is a fair distribution for probability 0.5', () => {
    expect(PGF.bernoulli(0.5)).toEqual(new PGF([0.5, 0.5]))
  })
  
  test('is a biased distribution for other probabilities', () => {
    expect(PGF.bernoulli(0.75)).toEqual(new PGF([0.25, 0.75]))
  })
})
