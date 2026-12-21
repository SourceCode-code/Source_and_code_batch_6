# Theory Notes: JavaScript Functions

## Overview
A function is a container used to store reusable code. It helps in code management, avoids repetition, prevents syntax mistakes, and makes code dynamic.

## Function Classification

### 1. Based on Writing Style
- **Declarative Function**: Function name is declared while creating it.
- **Expression Function**: Function is stored in a variable.
- **Arrow Function**: Uses arrow syntax instead of the `function` keyword.

### 2. Based on Parameters and Return Type
- **With parameter, without return type**
- **Without parameter, without return type**
- **With parameter, with return type**
- **Without parameter, with return type**

## Function Syntax

### Declarative Function
```javascript
function sayHello() {
    console.log("hello!");
}
sayHello();
```

### Expression Function
```javascript
let printName = function (name) {
    return name;
};
let a = printName("sid");
console.log(a);
```

### Arrow Function
```javascript
let bye = () => {
    console.log("bye");
};
bye();
```

## Parameter Types

### With Return Type
```javascript
function add(num1, num2) {
    return num1 + num2;
}
let q = add(2, 3);
console.log(q + 10); // 15
console.log(q + q); // 30
```

### Without Return Type (uses console.log)
```javascript
function calci(x, y) {
    console.log(x + y);
    console.log(x - y);
    console.log(x * y);
    console.log(x / y);
    console.log(x % y);
    console.log(x ** y);
}
calci(100, 50);
```

### Default Parameters
```javascript
function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
}
greet(); // "Hello, Guest!"
greet("Siddhant"); // "Hello, Siddhant!"

function multiply(a, b = 1) {
    return a * b;
}
console.log(multiply(5));    // 5
console.log(multiply(5, 3)); // 15
```

### Rest Parameters ( variadic functions)
```javascript
function get_sum(...numbers) {
    let total = 0;
    for (let n = 0; n < numbers.length; n++) {
        total += numbers[n];
    }
    return total;
}
console.log(get_sum(0, 1, 2)); // 3
console.log(get_sum(0, 1, 2, 3, 4, 5, 6, 7, 8, 9)); // 45
```

## Special Function Types

### Immediately Invoked Function Expression (IIFE)
```javascript
(function() {
    console.log("IIFE executed immediately!");
})();
```

### Recursive Function
```javascript
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(5)); // 120
```

### Higher-Order Functions (recap)
Functions that take other functions as parameters or return a function.

### Callback Function
```javascript
function add(n) {
    return n ** 2;
}

function get_cube(callback, n) {
    return callback(n) * n;
}
console.log(get_cube(add, 2)); // 8 (2^2 * 2)
```

### Returning Function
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

---

**Key Takeaways:**
- Functions promote code reusability and maintainability
- Three main writing styles: declarative, expression, and arrow
- Functions can have default parameters and rest parameters
- IIFE allows code execution immediately after definition
- Recursive functions call themselves with a base case to stop
- Higher-order functions either take callbacks or return functions
- Use `return` when you need to send a value back; use `console.log` for output-only functions