//ASYNC AND AWAIT ->
/* 
Async and Await are two keywords used to handle async operation 

They are built on top of promise

*/


async function hello() {
    return "hello"
}

console.log(hello())




// note async function will always return a promise 

// Await keyword is used to settle the promsie return by the async keyword


async function Sayhello() {
    let word = await hello()
    console.log(word)
}


Sayhello()


//promsie and async and await difference 

function get_user() {
    return new Promise((reslove) => {
        setTimeout(() => {
            reslove("siddhant")
        }, 2000)
    })
}


get_user().then((user) => {
    console.log(user)
})


// ASYNC AND AWAIT 

/*
function get_user(){
    return new Promise((reslove)=>{
        setTimeout(()=>{
            reslove("siddhant")
        },2000)
    })
}
    */

async function display_user() {
    let user = await get_user();
    console.log(user)
}

display_user()


//------------------------------------------------------------

/*

promise  
use .then()
use .catch()
long chaning becomes diffcult to manage and read 




*/


/*
async and await

use await
try and catch 
easier to understand squentiol flow 
*/


//ZOMato 

// opening the app 
// selecting restuarnt 
// adding required dish to cart
// select adddress 
// make the payment 
// delivery 



function Opening_ZOmato(user) {
    return new Promise((reslove) => {
        setTimeout(() => {
            console.log(` The App is opened now for ${user}`)
            reslove(user)
        }, 6000);
    })
}



function Select_resturant(user) {
    return new Promise((reslove) => {
        setTimeout(() => {
            console.log(`  ${user}select a new restrant`)
            reslove(user)
        }, 8000);
    })
}


function adding_dish(user) {
    return new Promise((reslove) => {
        setTimeout(() => {
            console.log(` ${user} has added his dish`)
            reslove(user)
        }, 2000);
    })
}


function payment(user) {
    return new Promise((reslove) => {
        setTimeout(() => {
            console.log(`  ${user} payment is successfull`)
            reslove(user)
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

async function order_form_zomato(user) {
    console.log("process has started")
    await Opening_ZOmato(user)
    await Select_resturant(user)
    await adding_dish(user)
    await payment(user)
    console.log("the process has been completed ")
}

order_form_zomato("sid")


order_form_zomato("vaibhav")


    // playwright -> 
    // call stack 
    // web api 
    // calllback qaue 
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
        
        // open a weboiste 
        await page.goto("url")
    
        //eneter username 
    await page.locator("userelement").fill("username")    
        })
    
    
    
        
    test("verify login ",({page})=>{
        
    page.goto(url).then((messsgae)=>{
        reslove(message)}).catch((error)=>{
            reject(error)})
        
        })
    
    
    
    
    
    
    
    */


