// ASSIGNMENT: JavaScript Object Creation & OOP (Lecture 22)

// ============================================================
// Q1: Object Literal Creation
// ============================================================
// Create an object "student" with properties: name, age, course
// and a method "getDetails()" that returns the student info

// Write your code below:
const student = {
    name: "Alice",
    age: 20,
    course: "Computer Science",
    getDetails: function() {
        return this.name + " is " + this.age + " years old and studying " + this.course;
    }
};

console.log("Q1 - Student details:", student.getDetails());

// ============================================================
// Q2: 'this' Keyword Context
// ============================================================
// Given the object below, what will person.fullName() return?
// Explain the 'this' context.

const person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

console.log("Q2 - fullName():", person.fullName()); // "John Doe"

// Also test 'this' alone:
console.log("Q2 - this alone:", this); // window/global or undefined

// ============================================================
// Q3: Constructor Function
// ============================================================
// Write a constructor function "Car" that creates car objects
// with properties: make, model, year
// and a method "getInfo()" that returns "make model (year)"

// Write your code below:
function Car(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.getInfo = function() {
        return this.make + " " + this.model + " (" + this.year + ")";
    };
}

const myCar = new Car("Toyota", "Camry", 2022);
console.log("Q3 - Car info:", myCar.getInfo());

// ============================================================
// Q4: Factory Function
// ============================================================
// Write a factory function "createUser" that returns
// an object with: name, age, role properties

// Write your code below:
function createUser(name, age, role) {
    return {
        name: name,
        age: age,
        role: role
    };
}

const user1 = createUser("Bob", 30, "developer");
const user2 = createUser("Alice", 25, "designer");
console.log("Q4 - user1:", user1);
console.log("Q4 - user2:", user2);

// ============================================================
// Q5: ES6 Class Creation
// ============================================================
// Write an ES6 class "Product" with:
// - constructor with: name, price, category
// - method "getPriceWithTax(taxRate)" that returns price + tax
// - static method "createDefault()" that returns a default product

// Write your code below:
class Product {
    constructor(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }
    
    getPriceWithTax(taxRate) {
        return this.price + (this.price * taxRate / 100);
    }
    
    static createDefault() {
        return new Product("Generic", 9.99, "Miscellaneous");
    }
}

const p1 = new Product("Laptop", 1000, "Electronics");
console.log("Q5 - Product price with 10% tax:", p1.getPriceWithTax(10));
const defaultProduct = Product.createDefault();
console.log("Q5 - Default product:", defaultProduct.name, "-", defaultProduct.price);

// ============================================================
// Q6: Class Inheritance
// ============================================================
// Write a class "ElectricCar" that extends the "Car" class
// from Q3, adding a property "batterySize" and method "getBatteryInfo()"

// Write your code below:
class ElectricCar extends Car {
    constructor(make, model, year, batterySize) {
        super(make, model, year);
        this.batterySize = batterySize;
    }
    getBatteryInfo() {
        return "Battery size: " + this.batterySize + " kWh";
    }
}

const myElectricCar = new ElectricCar("Tesla", "Model 3", 2023, 75);
console.log("Q6 - Electric car info:", myElectricCar.getInfo());
console.log("Q6 - Battery info:", myElectricCar.getBatteryInfo());
console.log("Q6 - Is ElectricCar instance of Car:", myElectricCar instanceof Car);

// ============================================================
// Q7: Property Shorthand & Computed Names
// ============================================================
// Create an object using property shorthand and computed property names

// Write your code below:
const propName = "role";
const value = "admin";
const user = {
    name: "John",
    age: 25,
    [propName]: value
};

console.log("Q6 - User role:", user.role); // "admin"
console.log("Q6 - Full user:", user);

// ============================================================
// Q7: Delete Operator
// ============================================================
// Create an object with property "temporary", then delete it

// Write your code below:
const tempObj = { name: "Test", temporary: true };
console.log("Q7 - Before delete:", tempObj.temporary);
delete tempObj.temporary;
console.log("Q7 - After delete:", tempObj.temporary);

// ============================================================
// END OF ASSIGNMENT 22
// ============================================================