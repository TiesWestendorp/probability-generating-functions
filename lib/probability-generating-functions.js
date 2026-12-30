class PGF {
  constructor(distribution) {
    this.distribution = distribution
  }

  toJSON() { return this.distribution }

  static die(number_of_sides) { return new PGF([0, ...Array(number_of_sides).fill(1/number_of_sides)]) }
  static constant(constant) { return new PGF([...Array(constant).fill(0), 1]) }

  probabilityEqualTo(x)              { return this.distribution[x] || 0 }
  probabilityLessThan(x)             { return this.distribution.slice(0, x).reduce((sum, element) => sum + element, 0) }
  probabilityLessThanOrEqual(x)      { return this.distribution.slice(0, x + 1).reduce((sum, element) => sum + element, 0) }
  probabilityGreaterThan(x)          { return this.distribution.slice(x + 1).reduce((sum, element) => sum + element, 0) }
  probabilityGreaterThanOrEqualTo(x) { return this.distribution.slice(x).reduce((sum, element) => sum + element, 0) }

  // Adds two independent distributions
  add(other) {
    let newDistribution = Array(this.distribution.length + other.distribution.length - 1).fill(0)
    this.distribution.forEach((outcome1, index1) => {
        other.distribution.forEach((outcome2, index2) => {
            newDistribution[index1 + index2] += outcome1 * outcome2
        })
    })
    return new PGF(newDistribution)
  }

  // Add multiple independent identically distributed distributions
  multiply(constant) {
    if (constant == 0) return PGF.constant(0)
    if (constant == 1) return this
    return add(multiply(constant-1))
  }

  // Mixes two independent distributions by sampling from this.distribution with the given probability, and sampling from other.distribution with 1-probability.
  mix(other, probability) { return PGF.mix([[this, probability], [other, 1 - probability]]) }

  // Mixes multiple independent distributions by sampling from each distribution with their associated probability. The probabilities must sum to 1.
  static mix(pgfs_with_probabilities) {
    const newDistributionLength = Math.max(...pgfs_with_probabilities.map(pgf_with_probability => pgf_with_probability[0].distribution.length))
    let newDistribution = Array(newDistributionLength).fill(0)
    for (const pgf_with_probability of pgfs_with_probabilities) {
      pgf_with_probability[0].distribution.forEach((outcome, index) => {
        newDistribution[index] += outcome * pgf_with_probability[1]
      })
    }
    return new PGF(newDistribution)
  }

  max(other) {
    let newDistribution = Array(Math.max(this.distribution.length, other.distribution.length)).fill(0)
    this.distribution.forEach((outcome1, index1) => {
      other.distribution.forEach((outcome2, index2) => {
          newDistribution[Math.max(index1, index2)] += outcome1 * outcome2
        })
    })
    return new PGF(newDistribution)
  }

  min(other) {
    let newDistribution = Array(Math.min(this.distribution.length, other.distribution.length)).fill(0)
    this.distribution.forEach((outcome1, index1) => {
        other.distribution.forEach((outcome2, index2) => {
            newDistribution[Math.min(index1, index2)] += outcome1 * outcome2
        })
    })
    return new PGF(newDistribution)
  }

  toMermaid() {
    // TODO
  }

  expectedValue() { return distribution.reduce((accumulator, outcome, index) => accumulator + outcome*index, 0) }
}

module.exports.PGF = PGF
