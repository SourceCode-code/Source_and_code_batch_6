//OOP -> Object-Oriented Programming Structure 

//OBJECT -> Object is a descriptive data type used to store data in key-value pairs 

// Object literal -> create object manually by declaring them
let user_info = {
    name:"luffy",
    age: 26,
    role:"software engineer"
}

console.log(user_info) //{ name: 'luffy', age: 26, role: 'software engineer' }

// object literal -> create object manually by declaring them 


// methods to create objects in js 

// 1. Function Constructor 



/**
 * this -> this keyword refers to the object it belongs to.
 * It varies depending on where it is used:
 * - In a method: refers to the owner object
 * - Alone: refers to the global object (window in browsers, global in Node)
 * - In a function: depends on strict mode (undefined in strict, global otherwise)
 * - In a constructor: refers to the newly created instance
 *
 * Example: this in an object method
 */
let person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};
console.log(person.fullName()); // "John Doe" (this = person object)

/**
 * constructor -> a special function for creating and initializing objects
 * when used with the "new" keyword, it:
 * 1. Creates a new empty object
 * 2. Binds this to the new object
 * 3. Executes the function code
 * 4. Returns the new object
 *
 * Example: Constructor function for creating person objects
 */
function Person(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    
    this.fullName = function() {
        return this.firstName + " " + this.lastName;
    };
}

let person1 = new Person("Alice", "Smith", 25);
let person2 = new Person("Bob", "Johnson", 30);

console.log(person1.fullName()); // "Alice Smith"
console.log(person2.fullName()); // "Bob Johnson"
console.log(person1 instanceof Person); // true

/**
 * Example: Using this alone (global context in non-strict mode)
 * In browsers: this === window
 * In Node: this === global
 */
console.log((function() { return this; })()); // window (or global in Node) - depends on strict mode

/**
 * Example: this in regular function (non-method)
 * In strict mode: this is undefined
 * In non-strict mode: this is the global object
 */
"use strict";
console.log((function() { return this; })); // undefined in strict mode

// Exit strict mode for demo
/* global */


function User_Details(name, age, role) {
    this.name = name,
    this.age = age,
    this.role=role
}


let user_1 = new User_Details("user_1", 45, "lead")

let user_2 = new User_Details("user_2", 25, "assistant")

console.log(user_1)
console.log(user_2)


//User_Details { name: 'user_1', age: 45, role: 'lead' }
// User_Details { name: 'user_2', age: 25, role: 'assistant' }

// 2 FACTORY FUNCTIONS  --> 


function User_Info(name, age, role) {
    return {
        name,
        age,
        role
    }

}

let user_info_1 = User_Info("user_1", 45, "lead")

let user_info_2 = User_Info("user_2", 25, "assistant")

console.log(user_info_1) 
console.log(user_info_2)

/**
 * 
{ name: 'user_1', age: 45, role: 'lead' }
{ name: 'user_2', age: 25, role: 'assistant' }
 */


// ES6 Class -->

/**
 * class is more than object its a blueprint to create / get object and its methods
 * class defines the behavior of the object and object will represents its parent class
 * 
 */


// why is class important ? --> POM (PAGE OBJECT MODELING) ->IT IS TOTALLY BASED UPON CLASSES 


