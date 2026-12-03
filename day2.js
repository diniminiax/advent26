import { input } from "./day2-input.js";

const travelled = (program) => {
  let path = "roygbv".repeat(1000000);
  let stepsTaken = 0
  let steps = 0

  for (let i = 0; i < program.length; i++) {
    steps = path.indexOf(program[i])
    if (steps === 0) {
      path = path.slice(1)
      steps = path.indexOf(program[i])
      stepsTaken = stepsTaken + steps + 1
      path = path.slice(steps)
    } else if (steps === -1) {
      console.log("error")
      return NaN
    } else {
      stepsTaken += steps
      path = path.slice(steps)
    }
  }
  console.log(stepsTaken)
}

const rearranged = []

const rearrange = (values) => {
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "r") {
      rearranged.push(values[i])
    }
  }
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "v") {
      rearranged.push(values[i])
    }
  }
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "b") {
      rearranged.push(values[i])
    }
  }
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "g") {
      rearranged.push(values[i])
    }
  }
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "y") {
      rearranged.push(values[i])
    }
  }
  for (let i = 0; i < values.length; i++) {
    if (values[i] === "o") {
      rearranged.push(values[i])
    }
  }
}

travelled(input)
rearrange(input)
travelled(rearranged)