const { PGF } = require('../lib/probability-generating-functions')

describe('probabilities', () => {
  const d4 = PGF.die(4)

  test('probabilityEqualTo behaves as expected', () => {
    expect(d4.probabilityEqualTo(0)).toEqual(0)
    expect(d4.probabilityEqualTo(1)).toEqual(1/4)
    expect(d4.probabilityEqualTo(2)).toEqual(1/4)
    expect(d4.probabilityEqualTo(3)).toEqual(1/4)
    expect(d4.probabilityEqualTo(4)).toEqual(1/4)
    expect(d4.probabilityEqualTo(5)).toEqual(0)
  })
  
  test('probabilityLessThan behaves as expected', () => {
    expect(d4.probabilityLessThan(0)).toEqual(0)
    expect(d4.probabilityLessThan(1)).toEqual(0)
    expect(d4.probabilityLessThan(2)).toEqual(1/4)
    expect(d4.probabilityLessThan(3)).toEqual(2/4)
    expect(d4.probabilityLessThan(4)).toEqual(3/4)
    expect(d4.probabilityLessThan(5)).toEqual(4/4)
  })

  test('probabilityLessThanOrEqualTo behaves as expected', () => {
    expect(d4.probabilityLessThanOrEqualTo(0)).toEqual(0)
    expect(d4.probabilityLessThanOrEqualTo(1)).toEqual(1/4)
    expect(d4.probabilityLessThanOrEqualTo(2)).toEqual(2/4)
    expect(d4.probabilityLessThanOrEqualTo(3)).toEqual(3/4)
    expect(d4.probabilityLessThanOrEqualTo(4)).toEqual(4/4)
    expect(d4.probabilityLessThanOrEqualTo(5)).toEqual(4/4)
  })

  test('probabilityGreaterThan behaves as expected', () => {
    expect(d4.probabilityGreaterThan(0)).toEqual(4/4)
    expect(d4.probabilityGreaterThan(1)).toEqual(3/4)
    expect(d4.probabilityGreaterThan(2)).toEqual(2/4)
    expect(d4.probabilityGreaterThan(3)).toEqual(1/4)
    expect(d4.probabilityGreaterThan(4)).toEqual(0)
    expect(d4.probabilityGreaterThan(5)).toEqual(0)
  })

  test('probabilityGreaterThanOrEqualTo behaves as expected', () => {
    expect(d4.probabilityGreaterThanOrEqualTo(0)).toEqual(4/4)
    expect(d4.probabilityGreaterThanOrEqualTo(1)).toEqual(4/4)
    expect(d4.probabilityGreaterThanOrEqualTo(2)).toEqual(3/4)
    expect(d4.probabilityGreaterThanOrEqualTo(3)).toEqual(2/4)
    expect(d4.probabilityGreaterThanOrEqualTo(4)).toEqual(1/4)
    expect(d4.probabilityGreaterThanOrEqualTo(5)).toEqual(0)
  })
})
