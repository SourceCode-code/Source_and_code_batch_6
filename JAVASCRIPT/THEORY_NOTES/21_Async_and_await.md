# Theory Notes: JavaScript Async and Await

## Overview
Async and Await are two keywords used to handle asynchronous operations. They are built on top of Promises and make async code easier to write and read.

## Basic Concepts

### Async Keyword
- An `async` function always returns a Promise
- If you `return` a value from an async function, it automatically wraps it in a resolved Promise

```javascript
async function hello() {
    return "hello";
}
console.log("hello") // hello() returns a promise, so we log "hello" directly
```

### Await Keyword
- The `await` keyword pauses the execution of the async function until the Promise is settled
- Can only be used inside an `async` function

```javascript
async function Sayhello() {
    let word = await hello();
    console.log(word); // "hello"
}
Sayhello();
```

## Promise vs Async/Await

| Feature | Promise | Async/Await |
|---------|---------|-------------|
| Syntax | Uses `.then()` and `.catch()` | Uses `await` and `try/catch` |
| Readability | Chain can become long and hard to read | More sequential, easier to understand |
| Error Handling | `.catch()` block | `try/catch` block |
| Debugging | Harder to debug deep chains | Easier with stack traces |

### Difference Example
```javascript
// Promise way
function getUserPromise(userId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`User ${userId}`), 1000);
    });
}
getUserPromise(1).then(console.log); // "User 1" after 1s

// Async/Await way
async function getUserWithAsyncAwait(userId) {
    return await new Promise((resolve) => {
        setTimeout(() => resolve(`User ${userId}`), 1000);
    });
}
getUserWithAsyncAwait(2).then(console.log); // "User 2" after 1s
```

Both work the same way, but async/await is often more readable for complex flows.

## Zomato Order Example

### Promise Chaining
```javascript
Opening_ZOmato("XYZ")
    .then(Select_resturant)
    .then(adding_dish)
    .then(payment)
    .then((message) => {
        console.log("the order has been delivered");
    });
```

### Async/Await Pattern
```javascript
async function orderFromZomato(user) {
    console.log("process has started");
    await openingZomato(user);      // waits 6s
    await selectRestaurant(user);   // waits 8s
    await addingDish(user);         // waits 2s
    await payment(user);            // waits 10s
    console.log("the process has been completed ");
}
orderFromZomato("sid");
orderFromZomato("vaibhav");
```

**Output execution order:**
```
process has started
// (6s delay)
The App is opened now for sid
// (8s delay)
 sid selects a new restaurant
// (2s delay)
 sid has added the dish
// (10s delay)
 sid payment is successful
the process has been completed 
```

## Error Handling with Try/Catch

```javascript
async function fetchUserData(userId) {
    try {
        // Simulate API call
        const user = await new Promise((resolve) => {
            setTimeout(() => resolve({ id: userId, name: "John Doe", email: "john@example.com" }), 1000);
        });
        
        // Validate user data
        if (!user.name) {
            throw new Error("User name is required");
        }
        
        // Return formatted user data
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            formatted: `User: ${user.name} (${user.email})`
        };
    } catch (error) {
        console.error("Error fetching user data:", error.message);
        throw error; // Re-throw to allow caller to handle it
    }
}

// Using the function
async function runExample() {
    try {
        const user = await fetchUserData(123);
        console.log("Success:", user.formatted);
    } catch (error) {
        console.error("Failed:", error.message);
    }
}

runExample();
```

## Async/Await vs Promise Chaining

### Promise Chaining
```javascript
function getUserPromise() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("siddhant"), 2000);
    });
}

getUserPromise()
    .then((user) => {
        console.log("Promise then:", user);
        return user.toUpperCase();
    })
    .then((uppercaseUser) => {
        console.log("Promise then chained:", uppercaseUser);
    })
    .catch((error) => {
        console.log("Promise catch:", error);
    });
```

### Async/Await Equivalent
```javascript
async function getUserAsync() {
    try {
        const user = await getUserPromise();
        console.log("Async/await:", user);
        const uppercaseUser = user.toUpperCase();
        console.log("Async/await chained:", uppercaseUser);
    } catch (error) {
        console.log("Async/await catch:", error);
    }
}

getUserAsync();
```

**Both produce the same result, but async/await:**
- Is more sequential and easier to follow
- Uses standard try/catch (no need for cascading .catch())
- Avoids "callback pyramid" or "promise chain" depth issues

---

**Key Takeaways:**
- `async` keyword: makes a function return a Promise automatically
- `await` keyword: pauses execution until Promise settles; can only be used inside async functions
- Async/await is built on top of Promises
- Use `try/catch` for error handling with async/await
- Async/await makes async code look and behave more like synchronous code
- Better readability for complex sequential operations
- Both promise chaining and async/await work the same way, but async/await is preferred for complex flows
- Always wrap async/await in try/catch for proper error handling