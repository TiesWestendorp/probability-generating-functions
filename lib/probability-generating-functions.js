class PGF {
  constructor(distribution) {
    this.distribution = distribution
  }

  static die(numberOfSides) { return new PGF([0, ...Array(numberOfSides).fill(1/numberOfSides)]) }
  static constant(constant) { return new PGF([...Array(constant).fill(0), 1]) }

  // Mixes multiple independent distributions by sampling from each distribution with their associated probability. The probabilities must sum to 1.
  static mix(pgfsWithProbabilities) {
    const newDistributionLength = Math.max(...pgfsWithProbabilities.map(pgfsWithProbability => pgfsWithProbability[0].distribution.length))
    let newDistribution = Array(newDistributionLength).fill(0)
    for (const pgfsWithProbability of pgfsWithProbabilities) {
      pgfsWithProbability[0].distribution.forEach((outcome, index) => {
        newDistribution[index] += outcome * pgfsWithProbability[1]
      })
    }
    return new PGF(newDistribution)
  }
  static add(pgfs) {
    const distributions = pgfs.map(pgf => pgf.distribution)
    const newDistributionLength = distributions.reduce((sum, element) => sum + element.length, 0) - pgfs.length + 1
    let newDistribution = Array(newDistributionLength).fill(0)
    PGF.cartesianProduct(distributions, (outcomes, indices) => {
      newDistribution[indices.reduce((sum, index) => sum + index, 0)] += outcomes.reduce((product, element) => product * element, 1)
    })
    return new PGF(newDistribution)
  }
  static max(pgfs) {
    const distributions = pgfs.map(pgf => pgf.distribution)
    const newDistributionLength = Math.max(...distributions.map(distribution => distribution.length))
    let newDistribution = Array(newDistributionLength).fill(0)
    PGF.cartesianProduct(distributions, (outcomes, indices) => {
      newDistribution[Math.max(...indices)] += outcomes.reduce((product, element) => product * element, 1)
    })
    return new PGF(newDistribution)
  }
  static min(pgfs) {
    const distributions = pgfs.map(pgf => pgf.distribution)
    const newDistributionLength = Math.min(...distributions.map(distribution => distribution.length))
    let newDistribution = Array(newDistributionLength).fill(0)
    PGF.cartesianProduct(distributions, (outcomes, indices) => {
      newDistribution[Math.min(...indices)] += outcomes.reduce((product, element) => product * element, 1)
    })
    return new PGF(newDistribution)
  }

  static cartesianProduct(arrays, callback) {
    function recurse(depth, outcomes, indices) {
      if (depth === arrays.length) {
        callback(outcomes, indices)
        return
      }

      arrays[depth].forEach((outcome, index) => {
        recurse(
          depth + 1,
          [...outcomes, outcome],
          [...indices, index]
        )
      })
    }

    recurse(0, [], [])
  }

  probabilityEqualTo(x)              { return this.distribution[x] || 0 }
  probabilityLessThan(x)             { return this.distribution.slice(0, x).reduce((sum, element) => sum + element, 0) }
  probabilityLessThanOrEqualTo(x)    { return this.distribution.slice(0, x + 1).reduce((sum, element) => sum + element, 0) }
  probabilityGreaterThan(x)          { return this.distribution.slice(x + 1).reduce((sum, element) => sum + element, 0) }
  probabilityGreaterThanOrEqualTo(x) { return this.distribution.slice(x).reduce((sum, element) => sum + element, 0) }

  // Mixes two independent distributions by sampling from this.distribution with the given probability, and sampling from other.distribution with 1-probability.
  mix(other, probability) { return PGF.mix([[this, probability], [other, 1 - probability]]) }

  // Adds two independent distributions
  add(other) { return PGF.add([this, other]) }

  // Yields the maximum outcome of two independent distributions
  max(other) { return PGF.max([this, other]) }

  // Yields the minimum outcome of two independent distributions
  min(other) { return PGF.min([this, other]) }

  // Add multiple independent identically distributed distributions
  multiply(constant) {
    if (constant == 0) return PGF.constant(0)
    if (constant == 1) return this
    return this.add(this.multiply(constant-1))
  }

  toJSON() { return this.distribution }

  toMermaid() {
    return `xychart
    title "Probability distribution"
    x-axis "Damage" [${Array.from({ length: this.distribution.length }, (_, i) => i)}]
    y-axis "Probability (in %)" 0 --> ${Math.ceil(Math.max(...this.distribution) * 20) * 5}
    bar [${this.distribution.map(outcome => outcome * 100)}]`
  }

  expectedValue() { return this.distribution.reduce((accumulator, outcome, index) => accumulator + outcome*index, 0) }
}

module.exports.PGF = PGF
