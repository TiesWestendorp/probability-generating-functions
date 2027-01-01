const { PGF } = require('../lib/probability-generating-functions')

describe('geometric', () => {
  test('approximates a geometric distribution (1/5)', () => {
    expect(PGF.geometric(0.5, 0)).toEqual(new PGF([1]))
  })

  test('approximates a geometric distribution (2/5)', () => {
    expect(PGF.geometric(0.5, 1)).toEqual(new PGF([2/3, 1/3]))
  })

  test('approximates a geometric distribution (3/5)', () => {
    expect(PGF.geometric(0.25, 1)).toEqual(new PGF([4/7, 3/7]))
  })

  test('approximates a geometric distribution (4/5)', () => {
    const distribution = PGF.geometric(0.5).distribution
    for (let index = 0; index < distribution.length - 1; index += 1) {
        expect(distribution[index + 1] / distribution[index]).toEqual(expect.closeTo(0.5, 5))
    }
    expect(distribution.length).toEqual(101)
  })

  test('approximates a geometric distribution (4/5)', () => {
    const distribution = PGF.geometric(0.25).distribution
    for (let index = 0; index < distribution.length - 1; index += 1) {
        expect(distribution[index + 1] / distribution[index]).toEqual(expect.closeTo(0.75, 5))
    }
    expect(distribution.length).toEqual(101)
  })
})
