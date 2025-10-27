// Generate a series of odd numbers up to the given input

const a = parseInt(prompt("Enter a number: "));
let series = [];

for (let i = 0; i < a; i++) {
  series.push(2 * i + 1);
}

console.log("Output:", series.join(", "));
