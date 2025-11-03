//@ts-check

// TODO: Create a function called greet that takes a name parameter
// TODO: Make the greet function return "Hello, [name]!"
// TODO: Create a function called add that takes two parameters
// TODO: Make the add function return the sum of both parameters
// TODO: Call both functions and store their results in variables
// TODO: Print the results to the console


/**
 * @param {string} name
 * @returns {string}
 */
function greet(name) {
  return "Hello, " + name + "!";
}

/**
 * @param {number} num1
 * @param {number} num2
 * @returns {number}
 */
function add(num1, num2) {
  return num1 + num2;
}

let greating = greet("Toufeeq");
let sum = add(1, 2);

console.log(greating, sum);