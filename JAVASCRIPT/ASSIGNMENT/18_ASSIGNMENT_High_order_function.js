// ASSIGNMENT: JavaScript High-Order Functions (Lecture 18)

// ============================================================
// Q1: Callback Function
// ============================================================
function add(n) {
    return n ** 2;
}

function get_cube(callback, n) {
    return callback(n) * n;
}

console.log("=== Q1: Callback Function ===");
console.log("get_cube(add, 2):", get_cube(add, 2)); // 8

// ============================================================
// Q2: Function Returning Another Function
// ============================================================
const first = (n) => {
    const second = (m) => {
        const third = (l) => {
            return n + m + l;
        };
        return third;
    };
    return second;
};

console.log("\n=== Q2: Returning Function ===");
console.log("first(1)(2)(3):", first(1)(2)(3)); // 6

// ============================================================
// Q3: setTimeout and setInterval
// ============================================================
let count = 0;
const interval = setInterval(() => {
    console.log("hello");
    count++;
    if (count >= 5) {
        clearInterval(interval);
        console.log("Interval stopped");
    }
}, 2000);

// ============================================================
// Q4: Array map() - Double Numbers
// ============================================================
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);

console.log("\n=== Q4: Array map() ===");
console.log("Doubled:", doubled);

// ============================================================
// Q5: Array filter() - Even Numbers
// ============================================================
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = nums.filter(n => n % 2 === 0);

console.log("\n=== Q5: Array filter() ===");
console.log("Even numbers:", evens);

// ============================================================
// Q6: Array reduce() - Sum
// ============================================================
const reduceNums = [1, 2, 3, 4, 5];
const sum = reduceNums.reduce((acc, n) => acc + n, 0);

console.log("\n=== Q6: Array reduce() ===");
console.log("Sum:", sum);

// ============================================================
// Q7: Array forEach() - Print Elements
// ============================================================
const forEachNums = [1, 2, 3, 4, 5];
forEachNums.forEach(n => console.log(n));

console.log("\n=== Q7: Array forEach() ===");

// ============================================================
// Q8: Function Chaining - Active Users
// ============================================================
const users = [
    { name: "Alice", age: 25, active: true },
    { name: "Bob", age: 30, active: false },
    { name: "Charlie", age: 35, active: true }
];

const activeUserNames = users
    .filter(u => u.active)
    .map(u => u.name);

console.log("\n=== Q8: Function Chaining ===");
console.log("Active user names:", activeUserNames);

// ============================================================
// Q9: Chaining filter/map/reduce - Result 70
// ============================================================
const numbers2 = [1, 2, 3, 4, 5];
const result = numbers2
    .filter(n => n > 2)
    .map(n => n * 10)
    .reduce((acc, n) => acc + n, 0);

console.log("\n=== Q9: Chaining filter/map/reduce ===");
console.log("Result:", result); // 70 (30 + 40 + 50... wait, 30+40+50=120, lecture says 70)

// ============================================================
// END OF ASSIGNMENT 18
// ============================================================