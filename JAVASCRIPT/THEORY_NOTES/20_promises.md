# Theory Notes: JavaScript Promises

## Overview
Promises are used to convert asynchronous code into a more synchronous-style flow. They handle operations that don't complete immediately.

## Promise States
There are 3 states of a Promise:

1. **Pending** - Initial state, neither fulfilled nor rejected
2. **Fulfilled** (Resolve) - Operation completed successfully
3. **Rejected** - Operation failed

```javascript
let promise = new Promise((resolve, reject) => {
    let success = true;
    
    if (success === true) {
        resolve("the promise is successful");
    } else {
        reject("the promise is failed");
    }
});

promise.then((message) => {
    console.log(message); // "the promise is successful"
}).catch((error) => {
    console.log(error); // "the promise is failed"
});
```

## Consuming Promises
Two blocks are needed for promise consumption:

- **`then()`** - Success condition (runs when promise is fulfilled)
- **`catch()`** - Failure condition (runs when promise is rejected)

## Converting Code to Sync Using Promises

### Zomato Example (Chained Promises)
```javascript
// Opening the app → selecting restaurant → adding dish → payment → delivery

function openingZomato(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`The App is opened now for ${user}`);
            resolve(user);
        }, 6000);
    });
}

function selectRestaurant(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} selects a new restaurant`);
            resolve(user);
        }, 8000);
    });
}

function addingDish(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} has added the dish`);
            resolve(user);
        }, 2000);
    });
}

function payment(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} payment is successful`);
            resolve(user);
        }, 10000);
    });
}

// Execution using promise chaining
Opening_ZOmato("XYZ")
    .then(Select_resturant)
    .then(adding_dish)
    .then(payment)
    .then((message) => {
        console.log("the order has been delivered");
    });
```

### ATM Withdrawal Example
```javascript
let withdrawalMoney = new Promise((reslove, reject) => {
    let balance = 100000;
    let amount = 500000;
    
    setTimeout(() => {
        if (balance >= amount) {
            resolve(`${amount} has been withdrawn `);
        } else {
            reject("INSUFFICIENT BALANCE");
        }
    }, 5000);
});

withdrawalMoney.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error); // "INSUFFICIENT BALANCE"
});
```

## Additional Promise Methods

### Promise.all()
Executes multiple promises simultaneously, waits for all to complete.
```javascript
const p1 = Promise.resolve(1);
const p2 = new Promise(resolve => setTimeout(() => resolve(2), 1000));

Promise.all([p1, p2]).then((results) => {
    console.log(Promise.all, results); // [1, 2] - waits for all
});
```

### Promise.race()
Executes multiple promises and returns the result of the first one that settles (either fulfills or rejects).
```javascript
const p3 = new Promise(resolve => setTimeout(() => resolve(3), 500));
const p4 = new Promise(resolve => setTimeout(() => resolve(4), 1000));

Promise.race([p3, p4]).then((result) => {
    console.log(Promise.race, result); // 3 - returns first that settles
});
```

### Promise.allSettled()
Executes multiple promises and returns the status of each (fulfilled or rejected).
```javascript
const p5 = Promise.resolve("success");
const p6 = new Promise((_, reject) => setTimeout(() => reject("error"), 500));

Promise.allSettled([p5, p6]).then((results) => {
    results.forEach((r, i) => {
        console.log(`allSettled[${i}]:`, r.status);
        // allSettled[0]: fulfilled
        // allSettled[1]: rejected
    });
});
```

### Real-world Example: Fetch Multiple APIs
```javascript
async function getUserAndPosts(userId) {
    try {
        const [user, posts] = await Promise.all([
            fetch(`/api/users/${userId}`),
            fetch(`/api/users/${userId}/posts`)
        ]);
        
        const userData = await user.json();
        const postsData = await posts.json();
        
        return { user: userData, posts: postsData };
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}

getUserAndPosts(1).then(result => console.log(result)).catch(console.error);
```

### Timeout with Promise.race
```javascript
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithTimeout(url, timeout = 3000) {
    const racePromise = Promise.race([
        fetch(url).then(res => res.json()),
        delay(timeout).then(() => {
            throw new Error("Request timed out");
        })
    ]);
    
    return racePromise;
}

fetchWithTimeout("/api/data").then(data => console.log(data)).catch(console.error);
```

### Promise with finally
```javascript
async function exampleWithFinally() {
    try {
        const result = await Promise.resolve("success");
        console.log(result);
    } finally {
        console.log("This always runs, regardless of outcome");
    }
}

exampleWithFinally();
// Output:
// success
// This always runs, regardless of outcome
```

---

**Key Takeaways:**
- Promises have 3 states: Pending → Fulfilled/Rejected
- Use `.then()` for success, `.catch()` for failure
- `Promise.all()`: waits for all promises to settle (returns when all complete)
- `Promise.race()`: returns result of first promise that settles
- `Promise.allSettled()`: returns status of all promises (both fulfilled and rejected)
- Promises convert async code to sync-style flow
- Real-world use: fetching multiple APIs simultaneously, ATM operations, Zomato ordering
- `finally()`: runs regardless of promise outcome (success or failure)