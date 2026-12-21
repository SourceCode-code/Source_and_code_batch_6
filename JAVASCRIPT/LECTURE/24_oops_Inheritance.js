/*
================================================================================
JAVASCRIPT OOP - INHERITANCE
================================================================================

As automation testers, we use OOP concepts while designing and developing
automation frameworks.

This file covers:
1. What is OOP & its four pillars
2. What is Inheritance and why we use it
3. Basic inheritance example (Animal -> Dog)
4. The super keyword (super() and super.method())
5. Method Overriding
6. Method Overloading in JavaScript
7. Getters, Setters, and Static Methods in Inheritance
8. Composition vs Inheritance (when to use which)
9. Inheritance in Automation Testing Frameworks (Page Object Model)
10. Advantages & Disadvantages
11. Interview Questions with Answers
12. Best Practices
13. Practice Assignments
14. Final Revision
================================================================================

// ================================================================================
// 1. WHAT IS OOP?
// ================================================================================

/*
OOP stands for Object-Oriented Programming.

It is a programming approach where we organize our code using Classes and Objects.

OOP helps us write code that is:

1. Reusable
2. Maintainable
3. Organized
4. Scalable
5. Easy to manage

There are four major pillars of OOP:

1. Inheritance
2. Abstraction
3. Encapsulation
4. Polymorphism

Important for Automation Testers:

As automation testers, we use OOP concepts while designing and developing
automation frameworks.

For example:
- BasePage
- LoginPage
- HomePage
- BaseTest
- Common utilities

Inheritance helps us reuse common functionality across different pages and test classes.
*/

console.log("=== 1. WHAT IS OOP? ===");
console.log("OOP = Object-Oriented Programming");
console.log("Four Pillars: Inheritance, Abstraction, Encapsulation, Polymorphism");
console.log("");


// ================================================================================
// 2. WHAT IS INHERITANCE?
// ================================================================================

/*
Inheritance allows one class to acquire the properties and methods of another class.

In simple words:

A child class can reuse the functionality of a parent class without writing
the same code again.

Why do we use Inheritance?

1. Code Reusability - We can reuse existing code.
2. Maintainability - Changes in common parent functionality can benefit child classes.
3. Less Code Duplication - We don\'t need to write the same methods repeatedly.
4. Hierarchical Relationship - We can create parent-child relationships between classes.

Real-Life Example:

Consider an organization with different types of employees:
- Developer
- Tester
- Manager

All employees have common properties:
- Name
- Employee ID
- Department

But each employee has different responsibilities.

Instead of creating the same properties and methods for every employee,
we create one parent class called Employee.

Then we create child classes: Developer, Tester, Manager.

This is Inheritance.
*/

console.log("=== 2. WHAT IS INHERITANCE? ===");
console.log("Inheritance = Parent-Child relationship + Code Reusability");
console.log("");


// ================================================================================
// 3. BASIC INHERITANCE EXAMPLE (Animal -> Dog)
// ================================================================================

/*
Step 1: Create a Parent Class
*/

class Animal {
    constructor(name) {
        this.name = name;
    }

    stand() {
        console.log(`${this.name} is standing`);
    }
}

let cow = new Animal("Cow");

console.log(cow); // Animal { name: \'Cow\' }
cow.stand(); // Cow is standing

// Explanation:
// - Animal is the parent class.
// - constructor() initializes the name property.
// - stand() is a method of the Animal class.
// - cow is an object created from the Animal class.

// ================================================================================

/*
Step 2: Create a Child Class Using extends

The `extends` keyword is used to inherit properties and methods from another class.
*/

class Dog extends Animal {
    constructor(name, breed) {
        super(name); // calls the parent class constructor
        this.breed = breed;
    }

    eat() {
        console.log(`${this.name} is eating food`);
    }
}

let tom = new Dog("Tommy", "Labrador");

console.log(tom); // Dog { name: \'Tommy\', breed: \'Labrador\' }
tom.eat(); // Tommy is eating food
tom.stand(); // Tommy is standing (inherited from Animal)

// Explanation:
// - Animal is the Parent Class.
// - Dog is the Child Class.
// - extends is used to inherit the Animal class.
// - super() calls the parent class constructor.
// - eat() is a method specific to the Dog class.
// - stand() is inherited from the Animal class.

/*
Important: The Dog class can access both its own methods and inherited methods from Animal.
*/

console.log("=== 3. BASIC INHERITANCE EXAMPLE DONE ===");
console.log("");


// ================================================================================
// 4. THE SUPER KEYWORD
// ================================================================================

/*
The `super` keyword is used to access the parent class functionality.

It is used in two ways:

A. super() - Calling Parent Constructor

When a child class has its own constructor, it must call super() before accessing `this`.
*/

class Employee {
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
}

class Tester extends Employee {
    constructor(name, id, tool) {
        super(name, id); // calls the Employee constructor
        this.tool = tool;
    }
}

let tester_1 = new Tester("Siddhant", 101, "Playwright");

console.log(tester_1);
// Output:
// Tester {
//     name: \'Siddhant\',
//     id: 101,
//     tool: \'Playwright\'
// }

/*
What happens internally?

1. We create an object using the Tester class.
2. Tester constructor receives name, id and tool.
3. super(name, id) calls the Employee constructor.
4. The Employee constructor initializes name and id.
5. The Tester constructor initializes tool.

Remember:

If a child class defines a constructor, super() must be called before using this.
*/

// ================================================================================

/*
B. super.method() - Calling Parent Method

We can also use super to call a method from the parent class.
*/

class ParentClass {
    show() {
        console.log("I am the parent");
    }
}

class ChildClass extends ParentClass {
    showDetails() {
        super.show(); // calls the parent class show() method
        console.log("I am the child");
    }
}

let obj = new ChildClass();
obj.showDetails();
// Output:
// I am the parent
// I am the child

/*
Difference Between super() and super.method()

| Syntax         | Purpose                       |
| -------------- | ----------------------------- |
| super()        | Calls the parent constructor  |
| super.show()   | Calls the parent class method |
*/

console.log("=== 4. SUPER KEYWORD DONE ===");
console.log("");


// ================================================================================
// 5. METHOD OVERRIDING
// ================================================================================

/*
What is Method Overriding?

When a child class provides its own implementation of a method that already exists
in the parent class, it is called Method Overriding.

In simple words:

The child class changes or replaces the inherited behaviour of the parent method.

Real-Life Example:

Consider a company. The parent class has a method called work().

But:
- Developer writes code.
- Tester tests applications.
- Manager manages the team.

The method name is the same, but the behaviour is different.
*/

// Example 1: Basic Method Overriding

class ParentOverride {
    show() {
        console.log("I am a parent");
    }
}

class ChildOverride extends ParentOverride {
    show() {
        console.log("I am a child");
    }
}

let children = new ChildOverride();
children.show(); // Output: I am a child

/*
Why?

Both Parent and Child have a method called show().

When we call show() using the Child object, JavaScript executes the Child
class implementation.

This is called Method Overriding.
*/

// Example 2: Using super() with overridden method (execute both parent and child)

class ParentSuper {
    show() {
        console.log("I am a parent");
    }
}

class ChildSuper extends ParentSuper {
    show() {
        super.show(); // call parent method first
        console.log("I am a child");
    }
}

let objSuper = new ChildSuper();
objSuper.show();
// Output:
// I am a parent
// I am a child

console.log("=== 5. METHOD OVERRIDING DONE ===");
console.log("");


// ================================================================================
// 6. METHOD OVERLOADING IN JAVASCRIPT
// ================================================================================

/*
What is Method Overloading?

In traditional object-oriented languages, method overloading means creating multiple
methods with the same name but different parameter lists.

For example:

    add(a, b)
    add(a, b, c)
    add(a, b, c, d)

The programming language selects the appropriate method based on the arguments.

Important: Does JavaScript Support True Method Overloading?

JavaScript does NOT support traditional method overloading based on different
parameter signatures.

If we define multiple methods with the same name inside a class, the last definition
replaces the earlier one.
*/

class CalculatorBad {
    add(a, b) {
        return a + b;
    }

    add(a, b, c) {
        return a + b + c;
    }
}

const calBad = new CalculatorBad();

console.log(calBad.add(10, 20)); // Output: NaN

/*
Why?

The second add() method replaces the first one.

JavaScript executes:

    add(a, b, c) {
        return a + b + c;
    }

Since the third argument is missing, its value is undefined.
Therefore, the result becomes NaN.
*/

/*
How Can We Achieve Similar Behaviour in JavaScript?

We can use:

1. Default Parameters
2. Rest Parameters
3. Conditional Statements
*/

// Example Using Conditional Statements

class Calculator {
    add(a, b, c) {
        if (c !== undefined) {
            return a + b + c;
        }

        if (b !== undefined) {
            return a + b;
        }

        return a;
    }
}

const cal = new Calculator();

console.log(cal.add(10)); // Output: 10
console.log(cal.add(10, 20)); // Output: 30
console.log(cal.add(10, 20, 30)); // Output: 60

/*
Important:

This is not true method overloading. It is a way of achieving similar
functionality using conditional logic.
*/

// Example Using Rest Parameters (supports multiple numbers)

class CalculatorRest {
    add(...numbers) {
        return numbers.reduce((sum, num) => sum + num, 0);
    }
}

const calRest = new CalculatorRest();

console.log(calRest.add(10)); // Output: 10
console.log(calRest.add(10, 20)); // Output: 30
console.log(calRest.add(10, 20, 30)); // Output: 60
console.log(calRest.add(10, 20, 30, 40, 50)); // Output: 150

console.log("=== 6. METHOD OVERLOADING DONE ===");
console.log("");


// ================================================================================
// 7. GETTERS, SETTERS, AND STATIC METHODS IN INHERITANCE
// ================================================================================

/*
JavaScript classes support getters, setters, and static members.
These can also be inherited and overridden.
*/

class Vehicle {
    constructor(brand, speed) {
        this._brand = brand;
        this._speed = speed;
    }

    // Getter
    get brand() {
        return this._brand;
    }

    // Setter
    set speed(newSpeed) {
        if (newSpeed < 0) {
            console.log("Speed cannot be negative");
        } else {
            this._speed = newSpeed;
        }
    }

    // Static method - belongs to the class, not instances
    static getVehicleType() {
        return "Vehicle";
    }

    drive() {
        console.log(`${this._brand} is driving at ${this._speed} km/h`);
    }
}

class Car extends Vehicle {
    constructor(brand, speed, fuelType) {
        super(brand, speed);
        this._fuelType = fuelType;
    }

    // Override getter
    get brand() {
        return `Car: ${this._brand}`;
    }

    // Override static method
    static getVehicleType() {
        return "Car";
    }

    drive() {
        super.drive(); // call parent drive() first
        console.log(`Fuel type: ${this._fuelType}`);
    }
}

let myCar = new Car("Toyota", 120, "Petrol");
console.log(myCar.brand); // Output: Car: Toyota
myCar.speed = 140; // Uses setter
myCar.drive(); // Uses overridden drive() which calls super.drive()

console.log(Car.getVehicleType()); // Output: Car (static method)
console.log(Vehicle.getVehicleType()); // Output: Vehicle (static method)

console.log("=== 7. GETTERS, SETTERS, STATIC METHODS DONE ===");
console.log("");


// ================================================================================
// 8. COMPOSITION VS INHERITANCE
// ================================================================================

/*
When to use Inheritance vs Composition?

INHERITANCE (is-a relationship):
- Use when there is a clear "is-a" relationship (Dog IS-A Animal)
- Child classes share the same core identity as parent
- Use for code reuse in closely related classes

COMPOSITION (has-a relationship):
- Use when there is a "has-a" relationship (Car HAS-A Engine)
- More flexible, less tight coupling
- Preferred when you want to reuse functionality without inheritance
*/

// INHERITANCE EXAMPLE (is-a relationship)
class Shape {
    draw() {
        console.log("Drawing a shape");
    }
}

class Circle extends Shape {
    draw() {
        console.log("Drawing a circle");
    }
}

// COMPOSITION EXAMPLE (has-a relationship)
class Engine {
    start() {
        console.log("Engine started");
    }
}

class Car2 {
    constructor() {
        this.engine = new Engine(); // Car HAS-A Engine
    }

    start() {
        this.engine.start();
        console.log("Car started");
    }
}

let circle = new Circle();
circle.draw();

let myCar2 = new Car2();
myCar2.start();

console.log("=== 8. COMPOSITION VS INHERITANCE DONE ===");
console.log("");


// ================================================================================
// 9. INHERITANCE IN AUTOMATION TESTING FRAMEWORKS
// ================================================================================

/*
This is the most important practical application for automation testers.

Real-Time Scenario:

Imagine we are developing an automation framework for an application.

We have multiple pages:
1. Login Page
2. Home Page
3. Dashboard Page
4. Profile Page

Every page needs common browser operations:
- Click an element
- Enter text
- Get text
- Navigate to a URL

Instead of writing these methods separately in every page class, we create a
common parent class called BasePage.

All other page classes inherit from BasePage.

Framework Structure:

    Automation Framework
            |
            |
         BasePage
            |
            |
      ---------------------
      |        |          |
   LoginPage HomePage DashboardPage
            |
      -----------------
      |               |
   BaseTest       TestUtils
*/

// Step 1: Create BasePage

class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async clickElement(locator) {
        await locator.click();
    }

    async enterText(locator, value) {
        await locator.fill(value);
    }

    async getElementText(locator) {
        return await locator.textContent();
    }

    async waitForElement(locator) {
        await locator.waitFor();
    }
}

// Step 2: Create LoginPage

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login");
        this.errorMessage = page.locator(".error-message");
    }

    async login(username, password) {
        await this.enterText(this.username, username);
        await this.enterText(this.password, password);
        await this.clickElement(this.loginButton);
    }

    async getErrorMessage() {
        return await this.getElementText(this.errorMessage);
    }
}

// Step 3: Create HomePage

class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.dashboard = page.locator("#dashboard");
        this.userProfile = page.locator("#user-profile");
        this.logoutButton = page.locator("#logout");
    }

    async verifyDashboard() {
        return await this.dashboard.isVisible();
    }

    async logout() {
        await this.clickElement(this.userProfile);
        await this.clickElement(this.logoutButton);
    }
}

// Step 4: Create BaseTest (for test classes)

class BaseTest {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.homePage = new HomePage(page);
    }

    async openLoginPage() {
        await this.loginPage.navigate("https://example.com/login");
    }
}

/*
// Step 5: Use in Playwright Test

import { test, expect } from '@playwright/test';

test("Verify successful login", async ({ page }) => {

    const baseTest = new BaseTest(page);

    await baseTest.openLoginPage();
    await baseTest.loginPage.login("admin", "admin123");
    await expect(baseTest.homePage.dashboard).toBeVisible();

});

*/

console.log("=== 9. AUTOMATION FRAMEWORK EXAMPLE DONE ===");
console.log("(Playwright classes are defined but not executed - requires Playwright)");
console.log("");


// ================================================================================
// 10. ADVANTAGES & DISADVANTAGES OF INHERITANCE
// ================================================================================

console.log("=== 10. ADVANTAGES & DISADVANTAGES ===");
console.log("");

console.log("ADVANTAGES:");
console.log("1. Code Reusability - Reuse existing properties and methods");
console.log("2. Less Code Duplication - Avoid writing the same code multiple times");
console.log("3. Maintainability - Update common functionality in one place");
console.log("4. Extensibility - Add new functionality through child classes");
console.log("5. Framework Design - Build reusable BasePage and BaseTest structures");
console.log("");

console.log("DISADVANTAGES:");
console.log("1. Tight Coupling - Child classes depend on parent classes");
console.log("2. Complex Hierarchy - Too many parent-child relationships make code hard to understand");
console.log("3. Changes in Parent - Changes to parent can affect multiple child classes");
console.log("4. Overuse - Not every common functionality requires inheritance");
console.log("");
console.log("Best Practice: Use inheritance for genuine is-a relationships.");
console.log("Use composition for has-a relationships or unrelated reusable functionality.");
console.log("");


// ================================================================================
// 11. INTERVIEW QUESTIONS WITH ANSWERS
// ================================================================================

console.log("=== 11. INTERVIEW QUESTIONS WITH ANSWERS ===");
console.log("");

const interviewQA = [
    {
        q: "1. What is Inheritance in JavaScript?",
        a: "Inheritance allows one class to acquire the properties and methods of another class using the extends keyword."
    },
    {
        q: "2. Why do we use Inheritance?",
        a: "For code reusability, maintainability, less code duplication, and hierarchical relationships."
    },
    {
        q: "3. What is the difference between parent and child class?",
        a: "Parent class is the class being inherited from. Child class inherits from the parent class."
    },
    {
        q: "4. What is the purpose of extends?",
        a: "The extends keyword is used to create a child class that inherits from a parent class."
    },
    {
        q: "5. What is the purpose of super()?",
        a: "super() calls the parent class constructor from the child class constructor."
    },
    {
        q: "6. Can we use super() without extends?",
        a: "No. super() can only be used in a class that extends another class."
    },
    {
        q: "7. What is Method Overriding?",
        a: "When a child class provides its own implementation of a method already defined in the parent class."
    },
    {
        q: "8. What is Method Overloading?",
        a: "Having multiple methods with the same name but different parameters. Not natively supported in JS."
    },
    {
        q: "9. Does JavaScript support traditional Method Overloading?",
        a: "No. The last method definition replaces earlier ones with the same name."
    },
    {
        q: "10. What happens if two methods have the same name in a JavaScript class?",
        a: "The last definition wins and replaces earlier ones."
    },
    {
        q: "11. Can a child class access parent class methods?",
        a: "Yes, through inheritance or using super.methodName()."
    },
    {
        q: "12. Can a child class override a parent method?",
        a: "Yes, by defining a method with the same name in the child class."
    },
    {
        q: "13. Difference between super() and super.method()?",
        a: "super() calls parent constructor. super.methodName() calls a parent class method."
    },
    {
        q: "14. How is Inheritance used in Playwright framework?",
        a: "BasePage contains common methods; LoginPage, HomePage extend BasePage to reuse them."
    },
    {
        q: "15. What is BasePage in Page Object Model?",
        a: "A parent class containing common browser operations inherited by all page classes."
    },
    {
        q: "16. Why extend BasePage in LoginPage and HomePage?",
        a: "To reuse common methods (navigate, click, enterText) without duplicating code."
    },
    {
        q: "17. What are the disadvantages of Inheritance?",
        a: "Tight coupling, complex hierarchy, parent changes affect children, risk of overuse."
    },
    {
        q: "18. Difference between Inheritance and Composition?",
        a: "Inheritance is is-a relationship (extends). Composition is has-a relationship (containing objects)."
    }
];

interviewQA.forEach(item => {
    console.log(item.q);
    console.log("   Answer: " + item.a);
    console.log("");
});

console.log("");


// ================================================================================
// 12. BEST PRACTICES
// ================================================================================

console.log("=== 12. BEST PRACTICES ===");
console.log("");

console.log("1. Use inheritance only for genuine is-a relationships");
console.log("2. Keep inheritance hierarchy shallow (max 2-3 levels)");
console.log("3. Call super() before using this in child constructor");
console.log("4. Use composition over inheritance for unrelated functionality");
console.log("5. Document which methods are overridable in parent classes");
console.log("6. Use final/classes carefully - don\'t over-abstract");
console.log("7. In frameworks, BasePage should contain only common page operations");
console.log("8. Prefer composition for utility/helper functionality");
console.log("");


// ================================================================================
// 13. PRACTICE ASSIGNMENTS
// ================================================================================

console.log("=== 13. PRACTICE ASSIGNMENTS ===");
console.log("");

console.log("Assignment 1 - Animal Inheritance:");
console.log("  Create parent class Animal (name, age; eat(), sleep())");
console.log("  Create child classes: Dog, Cat, Cow (each with own method)");
console.log("");

console.log("Assignment 2 - Employee Management:");
console.log("  Create parent class Employee (name, id, department; displayDetails())");
console.log("  Create child classes: Developer, Tester, Manager (each with specific method)");
console.log("");

console.log("Assignment 3 - Method Overriding:");
console.log("  Create parent class Vehicle with start() method");
console.log("  Create child classes: Car, Bike, Bus (override start())");
console.log("");

console.log("Assignment 4 - Calculator:");
console.log("  Create Calculator class with add() supporting 1, 2, 3, or multiple numbers");
console.log("  Use rest parameters");
console.log("");

console.log("Assignment 5 - Playwright Framework:");
console.log("  Create BasePage, LoginPage, HomePage");
console.log("  BasePage: navigate(), clickElement(), enterText()");
console.log("  LoginPage and HomePage extend BasePage");
console.log("");


// ================================================================================
// 14. FINAL REVISION
// ================================================================================

console.log("=== 14. FINAL REVISION ===");
console.log("");

console.log("| Topic                  | Meaning                                        |");
console.log("|------------------------|------------------------------------------------|");
console.log("| OOP                    | Object-Oriented Programming                    |");
console.log("| Inheritance            | One class acquires functionality from another  |");
console.log("| Parent Class           | Class whose functionality is inherited         |");
console.log("| Child Class            | Class that inherits from another class         |");
console.log("| extends                | Used to inherit another class                  |");
console.log("| super()                | Calls the parent constructor                   |");
console.log("| super.method()         | Calls a parent class method                    |");
console.log("| Method Overriding      | Child provides own implementation of parent    |");
console.log("| Method Overloading     | Same name, different params - not in JS native |");
console.log("| Code Reusability       | Reusing existing code instead of rewriting     |");
console.log("");

console.log("Remember:");
console.log("  Inheritance = Code Reusability + Parent-Child Relationship + Extensibility");
console.log("");
console.log("Automation Testing Connection:");
console.log("  BasePage -> LoginPage / HomePage / DashboardPage");
console.log("");
console.log("This is one of the most common practical applications of Inheritance");
console.log("in a Page Object Model automation framework.");
console.log("");
console.log("==================================================================================");
console.log("END OF FILE - JAVASCRIPT OOP INHERITANCE");
console.log("==================================================================================");
