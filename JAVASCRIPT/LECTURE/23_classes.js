// WHAT IS A CLASS ?

/*
A class is blueprint or template used to create multiple objects with similair properties and methods



class  - Blueprint
Object -Actual instance create form blueprint
properties - Data or characteristic of an object
methods - Action or behaviour of an object
constructor -> Special method used to initialize an object

NOTE:- A class is not itself an object,but it is a template form which we create objects.
*/




/*
Difference Between object and class

OBJECT

let user={
name:"username",
password:"password"
}


CLASS SYNTAX

class CLassName {

}

 a class will have constructor, properties, getter setters , static methods and other methods
*/

// WHAT IS A CONSTRUCTOR ?

/*
A constructor is special method inside class

it autaomatically called whenever we create a new object using new keyword 

it is mainly used to initilaize the properties of an object 


SYNTAX FOR CONSTRUCTOR 

class ClassName {

constructor(parameter){


}

}


*/

// example of creating object with class 


class Details {

    constructor(fn, mn, ln) {
        this.fn = fn;
        this.mn = mn;
        this.ln = ln;

    }
}

let user_1 = new Details("jhon","michel","Doe")

console.log(user_1)

/*
this.fn -> property of the current object
fn = value recvied through constructor parameter 

*/


let user_2 = new Details("jhon","jack","Doe")

let user_3 = new Details("jack","fin","Doe")

console.log(user_2,user_3)


// one class can create mutiple objects, and each object can have different property value 


//-------------------------------------------------------------------------------

// default parameter constructor 

// if we pass parameter , theb object should use provided value
// if we do not pass paramter , the object should use a predefined daefault values 

class Employee{

    constructor(role ="User",access="Read-only"){
        this.role=role
        this.access=access
    }

}


let emp_01 = new Employee("HR","READ/WRITE")
console.log(emp_01)
let emp_02 = new Employee()
console.log(emp_02)


/*
userroles
application permisson
default configuration 
*/








