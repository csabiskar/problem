// Generate an odd number series based on input pattern

const a = parseInt(prompt("Enter a number: "));
let series = [];

if (a % 2 === 0) {
  for (let i = 1; i < a; i += 2) {
    series.push(i);
  }
} else {
  for (let i = 1; i <= a; i += 2) {
    series.push(i);
  }
}

console.log("Output:", series.join(", "));
