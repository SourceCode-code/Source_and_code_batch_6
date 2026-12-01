// ASSIGNMENT: JavaScript Sync and Async (Lecture 19)

// ============================================================
// Q1: Callback Hell
// ============================================================
// Rewrite the following callback hell code using async/await:
// Account creation → verify account → suggest content → upload

// Original callback hell:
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

function uplaod_content(user, callback) {
    setTimeout(() => {
        console.log(`the ${user} has started to publish`);
        callback();
    }, 2000);
}

// Original usage:
// Account_creation("sid",()=>{
//     verify_account("sid",()=>{
//         suggest_content("sid",()=>{
//             uplaod_content("sid",()=>{
//                 console.log("program has ended");
//             });
//         });
//     });
// });

// Write async/await version below:
console.log("\n=== Q1: Callback to Async/Await ===");
async function processUser(user) {
    await Account_creation_async(user);
    await verify_account_async(user);
    await suggest_content_async(user);
    await uplaod_content_async(user);
    console.log("program has ended");
}

// Helper functions with Promises
function Account_creation_async(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`the ${user} has been created `);
            resolve();
        }, 3000);
    });
}

function verify_account_async(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`the ${user} account has been verified `);
            resolve();
        }, 1000);
    });
}

function suggest_content_async(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`the ${user} preferred content has been shown`);
            resolve();
        }, 500);
    });
}

function uplaod_content_async(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`the ${user} has started to publish`);
            resolve();
        }, 2000);
    });
}

// Run the async function
processUser("sid");

// ============================================================
// Q2: setTimeout vs setInterval
// ============================================================
// Write code using setInterval to print "Learning JS" every 1 second,
// and after 5 seconds, stop the interval and print "Done"

// Write your code below:
let counter = 0;
const intervalId = setInterval(() => {
    console.log("Learning JS");
    counter++;
    if (counter >= 5) {
        clearInterval(intervalId);
        console.log("Done");
    }
}, 1000);

// ============================================================
// Q3: Synchronous Code Execution Order
// ============================================================
// Given the following code, what is the output order?
// Explain why:

// console.log("start");
// setTimeout(() => console.log("timeout1"), 0);
// console.log("middle");
// setTimeout(() => console.log("timeout2"), 0);
// console.log("end");

// Expected output:
// start
// middle
// end
// timeout1
// timeout2

console.log("\n=== Q3: Sync Execution Order ===");
console.log("start");
setTimeout(() => console.log("timeout1"), 0);
console.log("middle");
setTimeout(() => console.log("timeout2"), 0);
console.log("end");

// ============================================================
// Q4: Promise Chaining
// ============================================================
// Write promise chain code for Zomato order:
// Opening app → Select restaurant → Add dish → Payment → Delivery

function openingZomato(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`App opened for ${user}`);
            resolve(user);
        }, 3000);
    });
}

function selectRestaurant(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} selects restaurant`);
            resolve(user);
        }, 5000);
    });
}

function addingDish(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} adds dish`);
            resolve(user);
        }, 2000);
    });
}

function payment(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${user} payment successful`);
            resolve(user);
        }, 4000);
    });
}

// Write promise chain below:
openingZomato("XYZ")
    .then(selectRestaurant)
    .then(addingDish)
    .then(payment)
    .then(() => console.log("Order delivered"))
    .catch((err) => console.log("Error:", err));

// ============================================================
// Q5: Async/Await vs Promise Chaining
// ============================================================
// Compare the two approaches for the same Zomato flow.
// Write both versions and comment on the readability difference.

// Async/Await version (already shown in lecture notes):
/*
async function orderFromZomato(user) {
    console.log("process has started");
    await openingZomato(user);
    await selectRestaurant(user);
    await addingDish(user);
    await payment(user);
    console.log("the process has been completed ");
}
orderFromZomato("sid");
*/

console.log("\n=== Q5: Promise vs Async/Await ===");
console.log("See lecture notes for comparison");

// ============================================================
// END OF ASSIGNMENT 19
// ============================================================