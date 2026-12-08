// HUMAN CONDITIONS --> 

// FULLIL 
// REJECTED
// PENDING STATE

// ON BASIS OF THESE HUMAN PROMISES ARE BUILT 

// WHAT IS A PROMISE? PROMISES ARE USED TO CONVERT ASYNC CODE TO SYNC CODE 
// THERE ARE 3 STATES OF PROMISES 

// FULFILL -- (RESOLVE) -> SUCCESSFUL
// REJECTED --> (REJECT) --> FAILURE 
// PENDING STATE --> WAITING 


// NOTE :- SHOW ME AN EXAMPLE OF A PROMISE 
// THEY WILL SHOW A DEMO PROMISE AND WILL ASK TO FIX THE ERROR 

let promise = new Promise((resolve, reject) => {
    let success = true

    if (success === true) {
        resolve("the promise is successful")
    }
    else {
        reject("the promise is failed")
    }
}).then((message) => {
    console.log(message)
}).catch((error) => {
    console.log(error)
})

// NOTE: FOR CONSUMPTION OF PROMISE WE NEED 2 BLOCKS 
// THEN() --> SUCCESS CONDITION
// CATCH() --> FAILURE CONDITION



// HOW TO CONVERT YOUR CODE INTO SYNC USING PROMISE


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




/**
 * callback hell execution
Account_creation("sid",()=>{
    verify_account("sid",()=>{
        suggest_content("sid",()=>{
            upload_content("sid",()=>{
               console.log("program has ended") 
            })
        })
    })
})

 */



// for promise execution 


Opening_ZOmato("XYZ").then(Select_resturant).then(adding_dish).then(payment).then((message) => {
    console.log("the order has been delivered")
})


// ATM WITHDRAWAL OF 50000

// INSERT THE CARD 
// ENTER PIN 
// ATM SEND A REQUEST TO BANK SERVER 
// BANK VERIFIES
// ATM EITHER GIVES THE CASH OR SHOWS AN ERROR


// Additional Promise methods

// Promise.all example
const p1 = Promise.resolve(1)
const p2 = new Promise(resolve => setTimeout(() => resolve(2), 1000))

Promise.all([p1, p2]).then((results) => {
    console.log(Promise.all, results) // [1, 2] - waits for all
})


// Promise.race example
const p3 = new Promise(resolve => setTimeout(() => resolve(3), 500))
const p4 = new Promise(resolve => setTimeout(() => resolve(4), 1000))

Promise.race([p3, p4]).then((result) => {
    console.log(Promise.race, result) // 3 - returns first that settles
})


// Promise.allSettled example
const p5 = Promise.resolve("success")
const p6 = new Promise((_, reject) => setTimeout(() => reject("error"), 500))

Promise.allSettled([p5, p6]).then((results) => {
    results.forEach((r, i) => {
        console.log(`allSettled[${i}]:`, r.status)
    })
    // allSettled[0]: fulfilled
    // allSettled[1]: rejected
})


// Real-world example: Fetch multiple APIs

async function getUserAndPosts(userId) {
    try {
        const [user, posts] = await Promise.all([
            fetch(`/api/users/${userId}`),
            fetch(`/api/users/${userId}/posts`)
        ])
        const userData = await user.json()
        const postsData = await posts.json()
        return { user: userData, posts: postsData }
    } catch (error) {
        console.error("Error fetching data:", error)
        throw error
    }
}

getUserAndPosts(1).then(result => console.log(result)).catch(console.error)


// Example: Handling timeout with Promise.race

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

async function fetchWithTimeout(url, timeout = 3000) {
    const racePromise = Promise.race([
        fetch(url).then(res => res.json()),
        delay(timeout).then(() => {
            throw new Error("Request timed out")
        })
    ])
    return racePromise
}

fetchWithTimeout("/api/data").then(data => console.log(data)).catch(console.error)


// Example: Promise with finally

async function exampleWithFinally() {
    try {
        const result = await Promise.resolve("success")
        console.log(result)
    } finally {
        console.log("This always runs, regardless of outcome")
    }
}

exampleWithFinally() 


let withdrawalMoney = new Promise((resolve, reject) => {

    let balance = 100000
    let amount = 500000


    setTimeout(() => {
        if (balance >= amount) {
            resolve(`${amount} has been withdrawn `)
        }
        else {
            reject("INSUFFICIENT BALANCE")
        }
    },5000)

})


withdrawalMoney.then((result)=>{console.log(result)}).catch((error)=>{console.log(error)})

/**
 * promise() -> this will excute a single promsie
 * Promise.all() --> this will execute multiple Promises at the same time but will only give when everything is success
 * Promise.race() --> it will execute multiple Promises at the same time but give the output of who finishes first 
 * Promise.allSettled() --> it will execute multiple Promises at the same time and will tell me what happened at every step 
 * 
 */

