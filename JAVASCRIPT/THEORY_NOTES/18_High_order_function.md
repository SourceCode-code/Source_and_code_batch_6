# Theory Notes: JavaScript High-Order Functions

## Overview
High-Order Functions are functions that take other functions as parameters or return a function as a result.

## 1. Callback Function
A function where the input parameter is another function is called a callback function.

### Basic Example
```javascript
function add(n) {
    return n ** 2;
}

function get_cube(callback, n) {
    return callback(n) * n;
}
console.log(get_cube(add, 2)); // 8 (2^2 * 2)
```

### Callback Hell
When async code is placed in callback functions, leading to deeply nested code:
```javascript
Account_creation("sid", () => {
    verify_account("sid", () => {
        suggest_content("sid", () => {
            uplaod_content("sid", () => {
                console.log("program has ended");
            });
        });
    });
});
```

## 2. Returning Function
A function whose output is a function is called a returning function.

```javascript
const first = (n) => {
    const second = (m) => {
        const third = (l) => {
            return n + m + l;
        };
        return third;
    };
    return second;
};
console.log(first(1)(2)(3)); // 6
```

## 3. Built-in: setInterval and setTimeout

### setInterval
Executes a function at specified time intervals.
```javascript
setInterval(function hello() {
    console.log("hello");
}, 2000); // every 2 seconds
```

### setTimeout
Executes a function after a specified delay.
```javascript
setTimeout(function hello() {
    console.log("hello");
}, 5000); // after 5 seconds
```

### Practical Usage
```javascript
let interval = setInterval(() => {
    console.log("hello Welcome!");
}, 3000);

setTimeout(() => {
    clearInterval(interval); // stops setInterval
    console.log("lets learn!");
}, 10000);
```

## 4. Array High-Order Functions

### map()
Transforms each element in an array.
```javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
// Result: [2, 4, 6, 8, 10]
```

### filter()
Filters elements based on a condition.
```javascript
const evens = numbers.filter(n => n % 2 === 0);
// Result: [2, 4]
```

### reduce()
Reduces array to a single value.
```javascript
const sum = numbers.reduce((acc, n) => acc + n, 0);
// Result: 15
```

### forEach()
Executes a function for each element.
```javascript
numbers.forEach(n => console.log(n)); // 1 2 3 4 5
```

## 5. Function Chaining

```javascript
const users = [
    { name: "Alice", age: 25, active: true },
    { name: "Bob", age: 30, active: false },
    { name: "Charlie", age: 35, active: true }
];

// Get names of active users
const activeUserNames = users
    .filter(u => u.active)
    .map(u => u.name);

console.log(activeUserNames); // ["Alice", "Charlie"]

// Chaining filter, map, reduce
const result = numbers
    .filter(n => n > 2)
    .map(n => n * 10)
    .reduce((acc, n) => acc + n, 0);

console.log(result); // 70 (30 + 40)
```

---

**Key Takeaways:**
- High-order functions take functions as parameters or return functions
- Callback functions are used for async operations and event handling
- Returning functions enable function composition and closures
- setInterval repeats code at intervals; setTimeout delays execution
- Array methods: map (transform), filter (select), reduce (combine), forEach (iterate)
- Function chaining allows multiple operations in a clean, readable syntax