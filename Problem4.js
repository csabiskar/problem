// Count how many numbers in a list are multiples of 1 through 9

const numbers = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
const result = {};

for (let i = 1; i <= 9; i++) {
  let count = 0;
  for (let num of numbers) {
    if (num % i === 0) {
      count++;
    }
  }
  result[i] = count;
}

console.log("Output:", result);
