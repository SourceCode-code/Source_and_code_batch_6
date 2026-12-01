//OOP -> Object-Oriented Programming Structure 

//OBJECT -> Object is a descriptive data type used to store data in key-value pairs 

// Object literal -> create object manually by declaring them
let user_info = {
    name:"luffy",
    age:26,
    role:"software engineer"
}

console.log(user_info) //{ name: 'luffy', age: 26, role: 'software engineer' }

// object literal -> create object mannualy by delacring them 


// methods to create objects in js 

// 1 function constructor--> 



/**
 * this -> this keyword is a refer point . it refers to the scope of the object currently calling ( calling the context)
 * constructor ->its specail keyword which is used to create or initalize
 */

function User_Details(name,age,role){
    this.name = name,
    this.age = age,
    this.role=role
}


let user_1 = new User_Details("user_1",45,"lead")

let user_2 = new User_Details("user_2",25,"assistant")

console.log(user_1)
console.log(user_2)


//User_Details { name: 'user_1', age: 45, role: 'lead' }
// User_Details { name: 'user_2', age: 25, role: 'assistant' }

// 2 FACTORY FUNCTIONS  --> 


function User_Info(name,age,role){
    return {
        name,
        age,
        role
    }

}

let user_info_1 = new User_Info("user_1",45,"lead")

let user_info_2 = new User_Info("user_2",25,"assistant")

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
 * class defines the behaviuor of the object and object will reperst its parent class
 * 
 */


// why is class important ? --> POM (PAGE OBJECT MODELING) ->IT IS TOTALLY BASED UPON CLASSES 


