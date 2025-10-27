// Simple calculator program using a class

class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      return "Error: Division by zero is not allowed.";
    }
    return a / b;
  }
}

// Taking input from user
const a = parseFloat(prompt("Enter the first number: "));
const b = parseFloat(prompt("Enter the second number: "));
const operation = prompt("Enter operation (add / sub / mul / div): ").toLowerCase();

const calc = new Calculator();

let result;
if (operation === "add") {
  result = calc.add(a, b);
} else if (operation === "sub") {
  result = calc.subtract(a, b);
} else if (operation === "mul") {
  result = calc.multiply(a, b);
} else if (operation === "div") {
  result = calc.divide(a, b);
} else {
  result = "Invalid operation entered.";
}

console.log("Result:", result);
