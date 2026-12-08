// ASYNC AND AWAIT ->
/* 
Async and Await are two keywords used to handle async operation 

They are built on top of promise

*/


async function hello() {
    return "hello"
}

console.log("hello") // hello() returns a promise, so we log "hello" directly




// note async function will always return a promise 

// Await keyword is used to settle the promise returned by the async keyword


async function Sayhello() {
    let word = await hello()
    console.log(word)
}


Sayhello()


// Promise and async/await difference 

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("siddhant")
        }, 2000)
    })
}


getUser().then((user) => {
    console.log(user)
})


// ASYNC AND AWAIT 

/*
function getUser(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("siddhant")
        },2000)
    })
}
    */

async function display_user() {
    let user = await getUser();
    console.log(user)
}

display_user()


//------------------------------------------------------------

/*

promise  
use .then()
use .catch()
long chaining becomes difficult to manage and read 




*/


/*
async and await

use await
try and catch 
easier to understand sequential flow 
*/


//ZOMato 

// opening the app 
// selecting restuarnt 
// adding required dish to cart
// select adddress 
// make the payment 
// delivery 



function openingZomato(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`The App is opened now for ${user}`)
            resolve(user)
        }, 6000);
    })
}



function selectRestaurant(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(` ${user} selects a new restaurant`)
            resolve(user)
        }, 8000);
    })
}


function addingDish(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(` ${user} has added the dish`)
            resolve(user)
        }, 2000);
    })
}


function payment(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(` ${user} payment is successful`)
            resolve(user)
        }, 10000);
    })
}



// // for promise exceution 


Opening_ZOmato("XYZ").then(Select_resturant).then(adding_dish).then(payment).then((message) => {
    console.log("the order has been dlivered")
})


Opening_ZOmato("sid").then(Select_resturant).then(adding_dish).then(payment).then((message) => {
    console.log("the order has been dlivered")
})


Opening_ZOmato("x").then(Select_resturant).then(adding_dish).then(payment).then((message) => {
    console.log("the order has been dlivered")
})


// async and await 

async function orderFromZomato(user) {
    console.log("process has started")
    await openingZomato(user)
    await selectRestaurant(user)
    await addingDish(user)
    await payment(user)
    console.log("the process has been completed ")
}

orderFromZomato("sid")


orderFromZomato("vaibhav")


    // Playwright -> 
    // call stack 
    // web api 
    // Callback queue 
    // event loops 



    // how to use it in playwright 

    /*
    open the webiste 
    location element 
    username eneter 
    location element 
    passwordeneter 
    location element 
    click
    verify successfull 
    */


    /*
    
    test("verify login ",async({page})=>{
        
        // open a website 
        await page.goto("url")
    
        // enter username 
    await page.locator("userelement").fill("username")    
        })
    
    
    
        
    test("verify login ",({page})=>{
        
    page.goto(url).then((messsgae)=>{
        resolve(message)}).catch((error)=>{
            reject(error)})
        
        })
    
    
    
    
    
    
    
    */


// Async and Await vs Promise Chaining

// Promise chaining
function getUserPromise() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("siddhant"), 2000)
    })
}

getUserPromise()
    .then((user) => {
        console.log("Promise then:", user)
        return user.toUpperCase()
    })
    .then((uppercaseUser) => {
        console.log("Promise then chained:", uppercaseUser)
    })
    .catch((error) => {
        console.log("Promise catch:", error)
    })


// Async/await equivalent
async function getUserAsync() {
    try {
        const user = await getUserPromise()
        console.log("Async/await:", user)
        const uppercaseUser = user.toUpperCase()
        console.log("Async/await chained:", uppercaseUser)
    } catch (error) {
        console.log("Async/await catch:", error)
    }
}

getUserAsync()


// Async/Await with try/catch error handling

async function fetchUserData(userId) {
    try {
        // Simulate API call
        const user = await new Promise((resolve) => {
            setTimeout(() => resolve({ id: userId, name: "John Doe", email: "john@example.com" }), 1000)
        })
        
        // Validate user data
        if (!user.name) {
            throw new Error("User name is required")
        }
        
        // Return formatted user data
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            formatted: `User: ${user.name} (${user.email})`
        }
    } catch (error) {
        console.error("Error fetching user data:", error.message)
        throw error // Re-throw to allow caller to handle it
    }
}

// Using the function
async function runExample() {
    try {
        const user = await fetchUserData(123)
        console.log("Success:", user.formatted)
    } catch (error) {
        console.error("Failed:", error.message)
    }
}

runExample()


// Difference between Promise and async/await

console.log("\n--- Difference between Promise and async/await ---\n")

// Promise way
function getUserWithPromise(userId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`User ${userId}`), 1000)
    })
}

// Async/await way
async function getUserWithAsyncAwait(userId) {
    return await new Promise((resolve) => {
        setTimeout(() => resolve(`User ${userId}`), 1000)
    })
}

// Both work the same way, but async/await is often more readable for complex flows
getUserWithPromise(1).then(console.log)
getUserWithAsyncAwait(2).then(console.log)
