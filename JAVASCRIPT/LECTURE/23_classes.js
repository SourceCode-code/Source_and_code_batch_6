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

let user_1 = new Details("jhon", "michel", "Doe")

console.log(user_1)

/*
this.fn -> property of the current object
fn = value recvied through constructor parameter 

*/


let user_2 = new Details("jhon", "jack", "Doe")

let user_3 = new Details("jack", "fin", "Doe")

console.log(user_2, user_3)


// one class can create mutiple objects, and each object can have different property value 


//-------------------------------------------------------------------------------

// default parameter constructor 

// if we pass parameter , theb object should use provided value
// if we do not pass paramter , the object should use a predefined daefault values 

class Employee {

    constructor(role = "User", access = "Read-only") {
        this.role = role
        this.access = access
    }

}


let emp_01 = new Employee("HR", "READ/WRITE")
console.log(emp_01)
let emp_02 = new Employee()
console.log(emp_02)


/*
userroles
application permisson
default configuration 
*/



// Properties and methos in classes 

// every object contains propetryies and method

// property -> represent the data or charactersitc of a object 
//emoplyee name,empyole id , depratment , salary 

/*
METHODS -> a method is function defined inside class that represnt the behaviour or the action of an object

// display details , calculate salary //



*/


class Personal_details {

    constructor(fn, mn, ln, age) {
        this.fn = fn
        this.mn = mn
        this.ln = ln
        this.age = age
    }

    display_full_name() {
        console.log(`${this.fn} ${this.mn} ${this.ln}`)
    }

    showAge() {
        console.log(`${this.age}`)
    }

    get_birth_year() {
        let date = new Date()
        // currentyear - age
        console.log(date.getFullYear() - this.age)
    }



}



let person_1 = new Personal_details("siddhant", "arjun", "Gadakh", 27)
console.log(person_1) //Personal_details { fn: 'siddhant', mn: 'arjun', ln: 'Gadakh', age: 27 }
person_1.display_full_name() //siddhant arjun Gadakh
person_1.showAge()
person_1.get_birth_year()

let person_2 = new Personal_details("sid", "xxx", "yyyyy", 45)
person_2.display_full_name()
person_2.showAge()
person_2.get_birth_year()


/*
IMPORTANT POINT 

1 PROPERTIES STORE INFORMATION
2 METHODS PERFORMS OPERTAION
3 THIS REFERS TO CURRENT OBJECT 
4 WE CAN CREATE MULTIPLE METHODS INSIDE A CLASS 
5 WE CAN ACCESS OBJECT PROPTIERS AND METHODS USING DOT OPEARTOR 

*/


// GETTER AND SETTERS IN JS 

// GETTER AND SETTER ARE SPECIAL METHODS USED TO ACCESS AND UPDATE THE OBJECT PROPERTIES 


// GETTER ( GET) -> A GETTER IS USED TO RETRIEVE OR READ A PROPERTY VALUE 
// SETTER (SET)  -> A SETTER IS USED TO UPADTE OR MODIFY THE PROPERTY VALUE 


// THIS IS USED IN YOUR BANKING APPLICATION 
// GETTER -> CHECK YOUR BALANCE 
// SETTER ->UPDATE THE BALANCE 




// EXAMPLE 


class info {

    constructor(fn, ln, age) {
        this.fn = fn
        this.ln = ln
        this.age = age
    }

    get getAge() {
        console.log(this.age)
    }

    set modifyAge(age) {
        this.age = age
    }

    set change_firstname(fn){
        this.fn= fn
    }

}



let user = new info("sid", "gadakh", 27)

console.log(user) //info { fn: 'sid', ln: 'gadakh', age: 27 }

user.getAge


user.modifyAge = 50
user.change_firstname="xyz"

console.log(user)
user.getAge

// while access property do not use ()


// how seeter and getter are used as access paramter 

class Employee_{
    constructor(salary){
        this._salary= salary
    }

    get salary(){
        console.log(this._salary)
    }


    set upadte_salary(value){

        if(value<0){
            console.log("slaray cannot be negavtive")
        }else{
            this._salary=value
        }
    }
}


let emp_001 = new Employee_(30000)

console.log(emp_001)
emp_001.salary

emp_001.upadte_salary=50000
emp_001.salary

console.log(emp_001)



let emp_002 = new Employee_(50000)
console.log(emp_002)
emp_002.salary


// static methods 
// Static is keyword used to define amethod that bleongs dirtectly to the class ranther than individual objects 

/*

normal maethod in class  --> applies to object (called using a object )
static method in class --> applies to that class (called using classname )

*/


class User_info{
    constructor(fn,ln,age){
        this.fn=fn
        this.ln=ln
        this.age=age
    }

    showname(){
        console.log(`${this.fn} ${this.ln} `)
    }

    static showDate(){
        let date = new Date()

        let curdate= `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`
        console.log(curdate)
    }
}


let obj_1 = new User_info("jhon","doe","24")

obj_1.showname()

User_info.showDate() //7/12/2026

// static methods will not be applicable to instances of class (object produce form the class)



// OBJECT - ORIENTED PROGRAMMING (OOP)
/*
OOP stands for OBJECT ORINETED PROGRAMMING 

It is programming approach where we orgainze code using object and classes.

OOP  helps us 

Reusable
Maintainable
organized 
scalable
easier to manage the code 

JS SUPPORTS FOUR MAJOR PILLARS OF OOP

1 Inheritance 
2 Encapsulation
3 Abstrcation
4 Polymorphism 



*/


