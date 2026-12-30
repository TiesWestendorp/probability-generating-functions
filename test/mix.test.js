const { PGF } = require('../lib/probability-generating-functions')

describe('mix', () => {
  const d4 = PGF.die(4)
  const d6 = PGF.die(6)
  const c5 = PGF.constant(5)

  test('mixing non-overlapping distributions', () => {
    expect(d4.mix(c5, 1/4)).toEqual(new PGF([
        0,
        expect.closeTo(1/16, 5),
        expect.closeTo(1/16, 5),
        expect.closeTo(1/16, 5),
        expect.closeTo(1/16, 5),
        expect.closeTo(3/4, 5)
    ]))
    expect(d4.mix(c5, 1/3)).toEqual(new PGF([
        0,
        expect.closeTo(1/12, 5),
        expect.closeTo(1/12, 5),
        expect.closeTo(1/12, 5),
        expect.closeTo(1/12, 5),
        expect.closeTo(2/3, 5)
    ]))
    expect(d4.mix(c5, 1/2)).toEqual(new PGF([
        expect.closeTo(0, 5),
        expect.closeTo(1/8, 5),
        expect.closeTo(1/8, 5),
        expect.closeTo(1/8, 5),
        expect.closeTo(1/8, 5),
        expect.closeTo(1/2, 5)
    ]))
  })

  test('mixing overlapping distributions', () => {
    expect(d4.mix(d6, 1/4)).toEqual(new PGF([
        0,
        expect.closeTo(1/4 * 1/4 + 1/6 * 3/4, 5),
        expect.closeTo(1/4 * 1/4 + 1/6 * 3/4, 5),
        expect.closeTo(1/4 * 1/4 + 1/6 * 3/4, 5),
        expect.closeTo(1/4 * 1/4 + 1/6 * 3/4, 5),
        expect.closeTo(1/8, 5),
        expect.closeTo(1/8, 5)
    ]))
    expect(d4.mix(d6, 1/3)).toEqual(new PGF([
        0,
        expect.closeTo(1/4 * 1/3 + 1/6 * 2/3, 5),
        expect.closeTo(1/4 * 1/3 + 1/6 * 2/3, 5),
        expect.closeTo(1/4 * 1/3 + 1/6 * 2/3, 5),
        expect.closeTo(1/4 * 1/3 + 1/6 * 2/3, 5),
        expect.closeTo(1/9, 5),
        expect.closeTo(1/9, 5)
    ]))
    expect(d4.mix(d6, 1/2)).toEqual(new PGF([
        0,
        expect.closeTo(1/4 * 1/2 + 1/6 * 1/2, 5),
        expect.closeTo(1/4 * 1/2 + 1/6 * 1/2, 5),
        expect.closeTo(1/4 * 1/2 + 1/6 * 1/2, 5),
        expect.closeTo(1/4 * 1/2 + 1/6 * 1/2, 5),
        expect.closeTo(1/12, 5),
        expect.closeTo(1/12, 5)
    ]))
  })
})