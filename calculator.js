const input = require("readline-sync");

const calculator = {
  //Absolute Value Calculation: Given any number, return its absolute value.

  absoluteValueCal: function (value) {
    return Math.abs(value);
  },
  //Power Calculation: Calculate and return the value of a base raised to a specific power.
  powerCal: function (base, power) {
    return Math.pow(base, power);
  },
  // Square Root Finder: Calculate the square root of a number.

  squarerootCal: function (value) {
    return Math.sqrt(value);
  },
  //Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values.
  calMaxAndMin: function (data) {
    return `Max value is ${Math.max(...data)}, minimum value is ${Math.min(...data)}`;
  },
  //Random Number Generator: Generate a random integer within a specified range.
  randomNumberGenerator: function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  //Custom Rounding: Round a number to a specified number of decimal places
  customRounding: function (value, decimalPoints) {
    const decimalMultiplier = Math.pow(10, decimalPoints);
    return Math.round(value * decimalMultiplier) / decimalMultiplier;
  },
};

console.log("==========Welcome to Calculator Math Module=========");

const operations = [
  "Absolute Value Calculation",
  "Power Calculation",
  "Square Root Finder",
  "Maximum and Minimum Finder",
  "Random Number Generator",
  "Custom Rounding",
];

const response = input.keyInSelect(
  operations,
  "Which operation would you like to perform?",
);

/*Test the calculator by performing the following:
● Find the absolute value of -45.67. //output: 45.67
● Raise 5 to the power of 3.//output: 125
● Calculate the square root of 144. //output: 12
● Determine the largest and smallest values from [3, 78, -12,
0.5, 27]. //output: Max value is 78, minimum value is -12
● Generate a random number between 1 and 50. //output: 48
● Round 23.67891 to 2 decimal places.//output: 23.68*/

if (response === 0) {
  // Absolute Value Calculation
  const num = input.questionFloat("Enter a number: ");
  console.log(`Result: ${calculator.absoluteValueCal(num)}`);
} else if (response === 1) {
  // Power Calculation
  const base = input.questionFloat("Enter the base: ");
  const power = input.questionFloat("Enter the power: ");
  console.log(`Result: ${calculator.powerCal(base, power)}`);
} else if (response === 2) {
  // Square Root Finder
  const num = input.questionFloat("Enter a number: ");
  console.log(`Result: ${calculator.squarerootCal(num)}`);
} else if (response === 3) {
  // Maximum and Minimum Finder
  const numbers = input.question(
    "Enter numbers separated by commas (e.g. 3,78,-12): ",
  );
  const arrayData = numbers.split(",").map(Number); // using map(Number) to convert user entered string data to numbers.
  console.log(calculator.calMaxAndMin(arrayData));
} else if (response === 4) {
  // Random Number Generator
  const min = input.questionInt("Enter minimum integer: ");
  const max = input.questionInt("Enter maximum integer: ");
  console.log(`Random Number: ${calculator.randomNumberGenerator(min, max)}`);
} else if (response === 5) {
  // Custom Rounding
  const num = input.questionFloat("Enter the decimal number to round: ");
  const decimals = input.questionInt("Enter number of decimal places: ");
  console.log(
    `Result: ${calculator.customRounding(num, decimals).toFixed(decimals)}`,
  );
} else {
  console.log("Incorrect selection. Try again");
}
