// ASSIGNMENT: JavaScript Functions (Lecture 17)

// ============================================================
// Q1: Function Declarations vs Expressions
// ============================================================
// Given the following function declaration:
function calculate(x, y) {
    return x + y;
}

// Write a function expression that does the same thing
// and assign it to the variable "add"

// Write your code below:
const add = function(x, y) {
    return x + y;
};

// Test
console.log("=== Q1: Function Expression ===");
console.log("add(5, 3):", add(5, 3));

// ============================================================
// Q2: Arrow Function Conversion
// ============================================================
// Convert the following function to an arrow function:
// function greet(name) { return "Hello, " + name + "!"; }

// Write your code below:
const greet = (name) => {
    return "Hello, " + name + "!";
};

// Test
console.log("\n=== Q2: Arrow Function ===");
console.log("greet('Siddhant'):", greet("Siddhant"));

// ============================================================
// Q3: Function with Default Parameters
// ============================================================
// Write a function "greet" that has a default parameter "Guest"
// If no name is provided, it should greet "Guest"
// If a name is provided, it should greet that name

// Write your code below:
function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
}

// Test
console.log("\n=== Q3: Default Parameters ===");
greet();              // Should print: Hello, Guest!
greet("Siddhant");    // Should print: Hello, Siddhant!

// ============================================================
// Q4: Rest Parameters - Sum of Numbers
// ============================================================
// Write a function "getSum" that accepts any number of arguments
// and returns their sum using rest parameters

// Write your code below:
function getSum(...numbers) {
    let total = 0;
    for (let n = 0; n < numbers.length; n++) {
        total += numbers[n];
    }
    return total;
}

// Test
console.log("\n=== Q4: Rest Parameters ===");
console.log("getSum(1, 2, 3):", getSum(1, 2, 3));
console.log("getSum(0, 1, 2, 3, 4, 5, 6, 7, 8, 9):", getSum(0, 1, 2, 3, 4, 5, 6, 7, 8, 9));
console.log("getSum():", getSum());

// ============================================================
// Q5: IIFE (Immediately Invoked Function Expression)
// ============================================================
// Write an IIFE that logs "IIFE executed immediately!" to the console

// Write your code below:
(function() {
    console.log("IIFE executed immediately!");
})();

// Test - this should execute automatically above

// ============================================================
// Q6: Recursive Function - Factorial
// ============================================================
// Write a recursive function "factorial" that calculates n!
// factorial(5) should return 120 (5 × 4 × 3 × 2 × 1)
// factorial(0) should return 1

// Write your code below:
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Test
console.log("\n=== Q6: Recursive Function ===");
console.log("factorial(5):", factorial(5));
console.log("factorial(0):", factorial(0));
console.log("factorial(3):", factorial(3));

// ============================================================
// Q7: Callback Function
// ============================================================
// Write a function "processArray" that takes an array and a callback function
// The callback should square each number
// Return a new array with squared numbers

// Write your code below:
function processArray(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

// Test
console.log("\n=== Q7: Callback Function ===");
const numbers = [1, 2, 3, 4, 5];
const squared = processArray(numbers, (n) => n * n);
console.log("Original:", numbers);
console.log("Squared:", squared);

// ============================================================
// Q8: Higher-Order Function - Return a Function
// ============================================================
// Write a function "makeMultiplier" that takes a number "x"
// and returns a function that multiplies its input by "x"

// Write your code below:
function makeMultiplier(x) {
    return function(n) {
        return n * x;
    };
}

// Test
console.log("\n=== Q8: Higher-Order Function ===");
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log("double(5):", double(5));
console.log("triple(5):", triple(5));

// ============================================================
// END OF ASSIGNMENT 17
// ============================================================