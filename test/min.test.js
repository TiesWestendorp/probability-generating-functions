const { PGF } = require('../lib/probability-generating-functions')

describe('min', () => {
  const d4 = PGF.die(4)
  const d6 = PGF.die(6)

  test('the minimum of two d4 variables behaves as expected', () => {
    expect(d4.min(d4)).toEqual(new PGF([
        0,
        expect.closeTo(7/16, 5),
        expect.closeTo(5/16, 5),
        expect.closeTo(3/16, 5),
        expect.closeTo(1/16, 5)
    ]))
  })

  test('the minimum of two d6 variables behaves as expected', () => {
    expect(d6.min(d6)).toEqual(new PGF([
        0,
        expect.closeTo(11/36, 5),
        expect.closeTo(9/36, 5),
        expect.closeTo(7/36, 5),
        expect.closeTo(5/36, 5),
        expect.closeTo(3/36, 5),
        expect.closeTo(1/36, 5)
    ]))
  })

  test('the minimum of a d4 and d6 behaves as expected', () => {
    expect(d4.min(d6)).toEqual(new PGF([
        0,
        expect.closeTo(9/24, 5),
        expect.closeTo(7/24, 5),
        expect.closeTo(5/24, 5),
        expect.closeTo(3/24, 5)
    ]))
  })

  test('the minimum of three d4 variables behaves as expected', () => {
    expect(PGF.min([d4, d4, d4])).toEqual(new PGF([
        0,
        expect.closeTo(37/64, 5),
        expect.closeTo(19/64, 5),
        expect.closeTo(7/64, 5),
        expect.closeTo(1/64, 5)
    ]))
  })
})