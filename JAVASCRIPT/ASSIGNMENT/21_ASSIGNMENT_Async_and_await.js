// ASSIGNMENT: JavaScript Async and Await (Lecture 21)

// ============================================================
// Q1: Basic Async/Await
// ============================================================
// Write an async function that returns "Hello" and use await to get the result

// Write your code below:
async function sayHello() {
    return "Hello";
}

const result = sayHello();
console.log("Q1 - Promise:", result); // Promise { <pending> }
console.log("Q1 - Value:", await result); // Hello (need to use in async context)

// To test properly:
async function testQ1() {
    const val = await sayHello();
    console.log("Q1 - await value:", val);
}
testQ1();

// ============================================================
// Q2: Async/Await with try/catch
// ============================================================
// Write an async function that fetches user data with error handling

// Write your code below:
async function fetchUserData(userId) {
    try {
        const user = await new Promise((resolve) => {
            setTimeout(() => resolve({ id: userId, name: "John Doe", email: "john@example.com" }), 1000);
        });
        if (!user.name) { throw new Error("User name is required"); }
        return { id: user.id, name: user.name, email: user.email, formatted: "User: " + user.name + " (" + user.email + ")" };
    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    }
}

async function testQ2() {
    try {
        const user = await fetchUserData(123);
        console.log("Q2 - Success:", user.formatted);
    } catch (error) {
        console.log("Q2 - Failed:", error.message);
    }
}
testQ2();

// ============================================================
// Q3: Zomato Order Using Async/Await
// ============================================================
// Write async function to process Zomato order

// Write your code below:
async function orderFromZomato(user) {
    console.log("process has started");
    await openingZomato(user);
    await selectRestaurant(user);
    await addingDish(user);
    await payment(user);
    console.log("the process has been completed ");
}

console.log("Q3 - Starting order...");
orderFromZomato("sid");

// ============================================================
// Q4: Async/Await vs Promise Chaining
// ============================================================
// Compare the two approaches for sequential async operations.

// Promise chaining version:
// getUserPromise()
//     .then(user => {
//         console.log("Then:", user);
//         return user.toUpperCase();
//     })
//     .then(uppercaseUser => {
//         console.log("Chained:", uppercaseUser);
//     })
//     .catch(error => {
//         console.log("Catch:", error);
//     });

// Async/await version (from lecture notes):
/*
async function getUserAsync() {
    try {
        const user = await getUserPromise();
        console.log("Async/await:", user);
        const uppercaseUser = user.toUpperCase();
        console.log("Chained:", uppercaseUser);
    } catch (error) {
        console.log("Catch:", error);
    }
}
getUserAsync();
*/

console.log("Q4 - See lecture notes for Promise vs async/await comparison");

// ============================================================
// Q5: Multiple Async Operations with Promise.all and await
// ============================================================
// Write code that runs three async operations concurrently using Promise.all,

// then processes the results with async/await

// Write your code below:
async function concurrentOperations() {
    const [result1, result2, result3] = await Promise.all([
        new Promise(r => setTimeout(() => r("Operation 1 done"), 1000)),
        new Promise(r => setTimeout(() => r("Operation 2 done"), 2000)),
        new Promise(r => setTimeout(() => r("Operation 3 done"), 3000)),
    ]);
    console.log("Q5 - Results:");
    console.log("  ", result1);
    console.log("  ", result2);
    console.log("  ", result3);
}

concurrentOperations();

// ============================================================
// END OF ASSIGNMENT 21
// ============================================================