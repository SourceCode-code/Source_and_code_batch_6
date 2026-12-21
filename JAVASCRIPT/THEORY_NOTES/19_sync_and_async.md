# Theory Notes: JavaScript Sync and Async

## Overview
JavaScript is synchronous by nature, meaning code executes line by line. However, for heavy operations and timeouts, JavaScript becomes asynchronous.

## Synchronous (Sync)
- Code executes in order, line by line
- Each operation must complete before the next starts
- Example:
```javascript
console.log("hello");
console.log("world");
// Executes in order: hello -> world
```

## Asynchronous (Async)
- Operations that take time to complete
- Other code can run while waiting
- Essential for heavy functions, APIs, timeouts

### Why We Need Async
- JS is sync by nature but becomes async due to:
  - Heavy functions
  - timeouts
  - Building big applications

### Real-World Example (Instagram Posting)
1. Creation of user account
2. Verify your details
3. Start the use or suggest content
4. Upload a picture or start the activity

## Conversation Form: Async --> Sync

### 1. Callback Hell (Old Way)
Async code placed in callback functions, making code hard to read and maintain.

### 2. Promises (Used to build Cypress)
- Better structure than callbacks
- Chainable with `.then()` and `.catch()`

### 3. Async and Await (Used to build Playwright)
- Makes async code look synchronous
- Uses `try/catch` for error handling

## Callback Pattern

### Basic Callback
```javascript
function Account_creation(user, callback) {
    setTimeout(() => {
        console.log(`the ${user} has been created `);
        callback();
    }, 3000);
}

function verify_account(user, callback) {
    setTimeout(() => {
        console.log(`the ${user} account has been verified `);
        callback();
    }, 1000);
}

function suggest_content(user, callback) {
    setTimeout(() => {
        console.log(`the ${user} preferred content has been shown`);
        callback();
    }, 500);
}

function upload_content(user, callback) {
    setTimeout(() => {
        console.log(`the ${user} has started to publish`);
        callback();
    }, 2000);
}

// Usage - Callback Hell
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

**Output order:**
```
the sid has been created 
the sid account has been verified 
the sid preferred content has been shown
the sid has started to publish
program has ended
```

## Promise Pattern (Brief Overview)
- Promises convert async code to sync-style code
- Three states: Pending → Fulfilled/Rejected
- Used with `.then()`, `.catch()`, `.finally()`

## Async/Await Pattern
- Makes async code look and behave like sync code
- Uses `await` inside `async` functions
- Uses `try/catch` for error handling

```javascript
async function orderFromZomato(user) {
    console.log("process has started");
    await openingZomato(user);
    await selectRestaurant(user);
    await addingDish(user);
    await payment(user);
    console.log("the process has been completed ");
}
orderFromZomato("sid");
```

**Output (execution order):**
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

---

**Key Takeaways:**
- JS is synchronous by nature; async is used for time-consuming operations
- Callback hell: deeply nested callbacks making code unreadable
- Promises: improved callback structure with `.then()`/`.catch()`
- Async/Await: syntax that makes async code look synchronous
- `setInterval()`: repeats function at specified intervals
- `setTimeout()`: delays function execution
- Async/await with try/catch provides better error handling than promise chains