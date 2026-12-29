const { PGF } = require('../lib/probability-generating-functions')

describe('die', () => {
  test('a d4 behaves as expected', () => {
    expect(PGF.die(4)).toEqual(new PGF([0, 1/4, 1/4, 1/4, 1/4]))
  })
  
  test('a d6 behaves as expected', () => {
    expect(PGF.die(6)).toEqual(new PGF([0, 1/6, 1/6, 1/6, 1/6, 1/6, 1/6]))
  })

  test('a d10 behaves as expected', () => {
    expect(PGF.die(10)).toEqual(new PGF([0, 1/10, 1/10, 1/10, 1/10, 1/10, 1/10, 1/10, 1/10, 1/10, 1/10]))
  })

  test('a d12 behaves as expected', () => {
    expect(PGF.die(12)).toEqual(new PGF([0, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12, 1/12]))
  })

  test('a d20 behaves as expected', () => {
    expect(PGF.die(20)).toEqual(new PGF([0, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20, 1/20]))
  })
})