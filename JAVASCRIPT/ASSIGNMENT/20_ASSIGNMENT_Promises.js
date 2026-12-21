// ASSIGNMENT: JavaScript Promises (Lecture 20)

// ============================================================
// Q1: Basic Promise Creation
// ============================================================
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Promise resolved"), 2000);
});

myPromise.then((message) => {
    console.log("Q1 -", message);
}).catch((error) => {
    console.log("Q1 - Error:", error);
});

// ============================================================
// Q2: Promise with Condition
// ============================================================
let success = true;
const conditionPromise = new Promise((resolve, reject) => {
    if (success === true) { resolve("the promise is successful"); }
    else { reject("the promise is failed"); }
});

conditionPromise.then((message) => {
    console.log("Q2 -", message);
}).catch((error) => {
    console.log("Q2 -", error);
});

// ============================================================
// Q3: Zomato Order Using Promise Chaining
// ============================================================
Opening_ZOmato("XYZ")
    .then(Select_resturant)
    .then(adding_dish)
    .then(payment)
    .then((message) => { console.log("Q3 -", message); });

function openingZomato(user) {
    return new Promise((resolve) => {
        setTimeout(() => { console.log("App opened for " + user); resolve(user); }, 6000);
    });
}
function selectRestaurant(user) {
    return new Promise((resolve) => { setTimeout(() => { console.log(user + " selects restaurant"); resolve(user); }, 8000); });
}
function addingDish(user) {
    return new Promise((resolve) => { setTimeout(() => { console.log(user + " adds dish"); resolve(user); }, 2000); });
}
function payment(user) {
    return new Promise((resolve) => { setTimeout(() => { console.log(user + " payment successful"); resolve(user); }, 10000); });
}

// ============================================================
// Q4: Promise.all() Example
// ============================================================
const p1 = Promise.resolve(1);
const p2 = new Promise(r => setTimeout(() => r(2), 1000));
Promise.all([p1, p2]).then((results) => {
    console.log("Q4 - Promise.all:", results);
});

// ============================================================
// Q5: Promise.race() Example
// ============================================================
const p3 = new Promise(r => setTimeout(() => r(3), 500));
const p4 = new Promise(r => setTimeout(() => r(4), 1000));
Promise.race([p3, p4]).then((result) => {
    console.log("Q5 - Promise.race:", result);
});

// ============================================================
// Q6: Promise.allSettled() Example
// ============================================================
const p5 = Promise.resolve("success");
const p6 = new Promise((_, reject) => setTimeout(() => reject("error"), 500));
Promise.allSettled([p5, p6]).then((results) => {
    results.forEach((r, i) => { console.log("Q6 - allSettled[" + i + "]:", r.status); });
});

// ============================================================
// Q7: ATM Withdrawal Promise
// ============================================================
let balance = 100000;
let amount = 50000;
const atmPromise = new Promise((resolve, reject) => {
    setTimeout(() => { if (balance >= amount) { resolve(amount + " withdrawn"); } else { reject("INSUFFICIENT BALANCE"); } }, 3000);
});
atmPromise.then((result) => { console.log("Q7 -", result); }).catch((error) => { console.log("Q7 -", error); });

// ============================================================
// END OF ASSIGNMENT 20
// ============================================================