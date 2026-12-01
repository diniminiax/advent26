import { numbers } from "./day1-input.js"

const input = numbers.split(/\r?\n/).map(Number)

const findMost = (input) => {
  const occurances = {}
  input.forEach((value) => {
    occurances[value] = (occurances[value] || 0) +1;
  });
  
  const sorted = Object.entries(occurances).sort((a, b) => b[1] - a[1]);
  console.log(sorted)

  const final = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0])

  console.log(final)
}

findMost(input)

const findLeast = (input) => {
  const occurances = {}
  input.forEach((value) => {
    occurances[value] = (occurances[value] || 0) +1;
  });
  
  const sorted = Object.entries(occurances).sort((a, b) => a[1] - b[1]);
  console.log(sorted)

  const final = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0])

  console.log(final)
}

findMost(input)
findLeast(input)