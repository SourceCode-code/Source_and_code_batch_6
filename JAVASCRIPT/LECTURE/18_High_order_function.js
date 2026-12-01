// HIGH ORDER FUNCTION --> HIGH ORDER FUNCTIONS ARE FUNCTIONS THAT TAKE OTHER FUNCTIONS AS PARAMETER OR RETURN A FUNCTION 

// 1 CALLBACK FUNCTION -> A function where the input parameter is another function is called a callback function

// example


//first normal function 


function add(n){
return n**2
}

console.log(add(2))


//callback or second function 

function get_cube(callback,n){
    return callback(n)*n
}

console.log(get_cube(add,2))


//callback hell() -->

// 2 RETURNING FUNCTION -> A function whose output is a function is called a returning function 

const first = (n)=>{
    const second = (m)=>{
        const third=(l)=>{
            return n+m+l
        }
        return thrid
    }
    return second
}


console.log(first(1)(2)(3))



// note these two high order functions above are a bit outdated 

// setInterval() -to take the output of the function at certain interval 
// setTimeout() -to take dealy of showing the output by given amount of time 



// setInterval() -> the global method which takes callback function as a parameter and duration as parameter 

// syntax   setInterval(callback, timeInterval)


setInterval(function hello(){
    console.log("hello")
},2000)

setInterval(function welcome(){
    console.log("hello welcome to js")
},1000)

// setTimeout -> this method is used to trigger a function by given amount of delay 

//setTimeout(callback,delaytime)


setTimeout(function hello(){
    console.log("hello")
},5000)


// usecase in real world 

// create a script where a function triggers every 3 sec saying hello welcome and after 10 sec it will stop 


let interval =setInterval(()=>{
    console.log("hello Welcome!")
},3000)

setTimeout(()=>{
    clearInterval(interval) // this is used to stop set interval 
    console.log("lets learn !")
},10000)


// Array High-Order Functions: map, filter, reduce

const numbers = [1, 2, 3, 4, 5]

// map() -> transforms each element
const doubled = numbers.map(n => n * 2)
console.log(doubled) // [2, 4, 6, 8, 10]

// filter() -> filters elements based on condition
const evens = numbers.filter(n => n % 2 === 0)
console.log(evens) // [2, 4]

// reduce() -> reduces array to single value
const sum = numbers.reduce((acc, n) => acc + n, 0)
console.log(sum) // 15

// forEach() -> executes function for each element
numbers.forEach(n => console.log(n)) // 1 2 3 4 5


// Practical example: Process user data

const users = [
    { name: "Alice", age: 25, active: true },
    { name: "Bob", age: 30, active: false },
    { name: "Charlie", age: 35, active: true }
]

// Get names of active users
const activeUserNames = users
    .filter(u => u.active)
    .map(u => u.name)

console.log(activeUserNames) // ["Alice", "Charlie"]


// Chaining high-order functions

const result = numbers
    .filter(n => n > 2)
    .map(n => n * 10)
    .reduce((acc, n) => acc + n, 0)

console.log(result) // 70 (30 + 40)


// sync 
// async 



// 