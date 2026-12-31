# probability-geneerating-functions

This library offers a way to calculate exact probability distributions of the non-negative integers, and to compose them in various ways.

## Installation

```
npm i probability-generating-functions
```

## Example

```javascript
const { PGF } = require('probability-generating-functions')

PGF.add([
    PGF.die(6),
    PGF.die(4),
    PGF.die(4),
    PGF.constant(4)
]).toMermaid()
```

```mermaid
xychart
    title "Probability distribution"
    x-axis "Outcome" [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]
    y-axis "Probability (in %)" 0 --> 20
    bar [0,0,0,0,0,0,0,1.0416666666666665,3.125,6.249999999999999,10.416666666666668,13.541666666666666,15.624999999999996,15.624999999999996,13.541666666666666,10.416666666666668,6.249999999999999,3.125,1.0416666666666665]
```

For some possible use cases, see the blog posts: 

- [Tabletop role-playing games and probability generating functions](https://bitsandtheorems.com/tabletop-role-playing-games-and-probability-generating-functions/)
- [The advantage of advantage](https://bitsandtheorems.com/the-advantage-of-advantage/)
- Or see the code in action through the `examples/`.