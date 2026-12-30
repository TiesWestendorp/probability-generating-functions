const { PGF } = require('../lib/probability-generating-functions')

describe('add', () => {
  const d4 = PGF.die(4)
  const d1 = PGF.constant(1)

  test('summing a PGF with a constant distribution shifts the distribution to the right', () => {
    expect(d4.add(d1)).toEqual(new PGF([0, 0, 1/4, 1/4, 1/4, 1/4]))
  })
  
  test('summing a constant PGF with itself shifts the distribution to the right', () => {
    expect(d1.add(d1)).toEqual(new PGF([0, 0, 1]))
  })

  test('summing a non-constant PGF with itself creates a bell curve', () => {
    expect(d4.add(d4)).toEqual(new PGF([0, 0, 1/16, 2/16, 3/16, 4/16, 3/16, 2/16, 1/16]))
  })
})
