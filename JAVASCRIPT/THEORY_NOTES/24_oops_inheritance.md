// INHERITANCE NOTES: JavaScript OOP - Inheritance

## Overview

Inheritance is one of the four major pillars of Object-Oriented Programming (OOP).
It allows one class (child class) to acquire the properties and methods of another class (parent class).
A child class can reuse the functionality of a parent class without writing the same code again.

**Four Pillars of OOP:**
1. Inheritance
2. Abstraction
3. Encapsulation
4. Polymorphism

**Why use Inheritance?**
| Reason | Description |
|--------|-------------|
| Code Reusability | Reuse existing properties and methods |
| Maintainability | Changes in parent benefit child classes |
| Less Code Duplication | Avoid writing the same code repeatedly |
| Hierarchical Relationship | Create parent-child relationships between classes |

**Important for Automation Testers:**
As automation testers, we use OOP concepts while designing automation frameworks.
Examples: BasePage, LoginPage, HomePage, BaseTest, Common utilities.
Inheritance helps reuse common functionality across pages and test classes.

## Real-Life Example

Consider an organization with different types of employees:
- Developer
- Tester
- Manager

All employees have common properties:
- Name
- Employee ID
- Department

Each employee has different responsibilities.

Instead of creating the same properties and methods for every employee,
we create one parent class called Employee, then create child classes:
Developer, Tester, Manager. This is Inheritance.

## Basic Syntax

\\\javascript
class ParentClass {
    constructor(param1, param2) {
        this.prop1 = param1;
        this.prop2 = param2;
    }
    parentMethod() {
        // parent functionality
    }
}

class ChildClass extends ParentClass {
    constructor(param1, param2, param3) {
        super(param1, param2);
        this.prop3 = param3;
    }
    childMethod() {
        // child-specific functionality
    }
}
\\\

## extends Keyword

The \extends\ keyword is used to inherit properties and methods from another class.

**Example:**
\\\javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
    stand() {
        console.log(\\ is standing\);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    eat() {
        console.log(\\ is eating food\);
    }
}

let tom = new Dog("Tommy", "Labrador");
tom.eat();   // Tommy is eating food
tom.stand(); // Tommy is standing (inherited)
\\\

**Key Points:**
- Animal is the Parent Class
- Dog is the Child Class
- extends is used to inherit Animal class
- super() calls the parent class constructor
- eat() is specific to Dog class
- stand() is inherited from Animal class

## super Keyword

The \super\ keyword is used to access parent class functionality.

### A. super() - Calling Parent Constructor

When a child class has its own constructor, it must call super() before accessing this.

\\\javascript
class Employee {
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
}

class Tester extends Employee {
    constructor(name, id, tool) {
        super(name, id);
        this.tool = tool;
    }
}

let tester_1 = new Tester("Siddhant", 101, "Playwright");
console.log(tester_1);
// Output: Tester { name: 'Siddhant', id: 101, tool: 'Playwright' }
\\\

**What happens internally:**
1. Object created using Tester class
2. Tester constructor receives name, id, tool
3. super(name, id) calls Employee constructor
4. Employee constructor initializes name and id
5. Tester constructor initializes tool

**Remember:** If a child class defines a constructor, super() must be called before using this.

### B. super.method() - Calling Parent Method

\\\javascript
class ParentClass {
    show() {
        console.log("I am the parent");
    }
}

class ChildClass extends ParentClass {
    showDetails() {
        super.show();
        console.log("I am the child");
    }
}

let obj = new ChildClass();
obj.showDetails();
// Output:
// I am the parent
// I am the child
\\\

| Syntax | Purpose |
|--------|---------|
| super() | Calls the parent constructor |
| super.method() | Calls a parent class method |

## Method Overriding

When a child class provides its own implementation of a method that already exists in the parent class, it is called Method Overriding.

The child class changes or replaces the inherited behaviour of the parent method.
The method name is the same, but the behaviour is different.

**Example 1: Basic Method Overriding**
\\\javascript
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
children.show();  // Output: I am a child
\\\

**Example 2: Using super() with Overridden Method**
\\\javascript
class ParentSuper {
    show() {
        console.log("I am a parent");
    }
}

class ChildSuper extends ParentSuper {
    show() {
        super.show();
        console.log("I am a child");
    }
}

let objSuper = new ChildSuper();
objSuper.show();
// Output:
// I am a parent
// I am a child
\\\

## Method Overloading in JavaScript

**What is Method Overloading?**
In traditional OOP languages, method overloading means creating multiple methods with the same name but different parameter lists:
- add(a, b)
- add(a, b, c)
- add(a, b, c, d)

**Does JavaScript support traditional Method Overloading?**
No. JavaScript does NOT support method overloading based on parameter signatures.

If we define multiple methods with the same name inside a class, the last definition replaces the earlier one.

**Example - The Problem:**
\\\javascript
class CalculatorBad {
    add(a, b) {
        return a + b;
    }
    add(a, b, c) {
        return a + b + c;
    }
}

const cal = new CalculatorBad();
console.log(cal.add(10, 20));  // Output: NaN (wrong!)
\\\

**Why?** The second add() replaces the first. JavaScript executes add(a, b, c) where c is undefined, so 10 + 20 + undefined = NaN.

**Solution - Use Conditional Statements:**
\\\javascript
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
console.log(cal.add(10));        // 10
console.log(cal.add(10, 20));    // 30
console.log(cal.add(10, 20, 30)); // 60
\\\

**Solution - Use Rest Parameters:**
\\\javascript
class CalculatorRest {
    add(...numbers) {
        return numbers.reduce((sum, num) => sum + num, 0);
    }
}

const calRest = new CalculatorRest();
console.log(calRest.add(10));           // 10
console.log(calRest.add(10, 20));       // 30
console.log(calRest.add(10, 20, 30));   // 60
console.log(calRest.add(10, 20, 30, 40, 50)); // 150
\\\

**Important:** This is not true method overloading. It is achieving similar functionality using conditional logic.

## Getters, Setters, and Static Methods in Inheritance

JavaScript classes support getters, setters, and static members. These can be inherited and overridden.

\\\javascript
class Vehicle {
    constructor(brand, speed) {
        this._brand = brand;
        this._speed = speed;
    }
    get brand() {
        return this._brand;
    }
    set speed(newSpeed) {
        if (newSpeed < 0) {
            console.log("Speed cannot be negative");
        } else {
            this._speed = newSpeed;
        }
    }
    static getVehicleType() {
        return "Vehicle";
    }
    drive() {
        console.log(\\ is driving at \ km/h\);
    }
}

class Car extends Vehicle {
    constructor(brand, speed, fuelType) {
        super(brand, speed);
        this._fuelType = fuelType;
    }
    get brand() {
        return \Car: \\;
    }
    static getVehicleType() {
        return "Car";
    }
    drive() {
        super.drive();
        console.log(\Fuel type: \\);
    }
}

let myCar = new Car("Toyota", 120, "Petrol");
console.log(myCar.brand);    // Car: Toyota
myCar.speed = 140;           // Uses setter
myCar.drive();               // Uses overridden drive() with super.drive()

console.log(Car.getVehicleType());   // Car (static)
console.log(Vehicle.getVehicleType()); // Vehicle (static)
\\\

## Composition vs Inheritance

When to use which?

**INHERITANCE (is-a relationship):**
- Use when there is a clear "is-a" relationship (Dog IS-A Animal)
- Child classes share the same core identity as parent
- Use for code reuse in closely related classes

**COMPOSITION (has-a relationship):**
- Use when there is a "has-a" relationship (Car HAS-A Engine)
- More flexible, less tight coupling
- Preferred when you want to reuse functionality without inheritance

**Inheritance Example:**
\\\javascript
class Shape {
    draw() { console.log("Drawing a shape"); }
}

class Circle extends Shape {
    draw() { console.log("Drawing a circle"); }
}
\\\

**Composition Example:**
\\\javascript
class Engine {
    start() { console.log("Engine started"); }
}

class Car {
    constructor() {
        this.engine = new Engine();  // Car HAS-A Engine
    }
    start() {
        this.engine.start();
        console.log("Car started");
    }
}
\\\

## Inheritance in Automation Testing Frameworks (Page Object Model)

This is the most important practical application for automation testers.

**Framework Structure:**
`
Automation Framework
        |
     BasePage
        |
  ---------------------
  |        |          |
LoginPage HomePage DashboardPage
        |
  -----------------
  |               |
 BaseTest    TestUtils
`

**Step 1: BasePage** - Common browser operations
\\\javascript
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
\\\

**Step 2: LoginPage** - Extends BasePage
\\\javascript
class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login");
    }
    async login(username, password) {
        await this.enterText(this.username, username);
        await this.enterText(this.password, password);
        await this.clickElement(this.loginButton);
    }
}
\\\

**Step 3: HomePage** - Extends BasePage
\\\javascript
class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.dashboard = page.locator("#dashboard");
    }
    async verifyDashboard() {
        return await this.dashboard.isVisible();
    }
}
\\\

**Step 4: BaseTest** - For test classes
\\\javascript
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
\\\

**What we achieved:**
1. Created common browser methods inside BasePage
2. LoginPage inherited common functionality
3. HomePage inherited common functionality
4. Avoided code duplication
5. Made framework easier to maintain

## Advantages & Disadvantages of Inheritance

**Advantages:**
1. Code Reusability - Reuse existing properties and methods
2. Less Code Duplication - Avoid writing the same code multiple times
3. Maintainability - Update common functionality in one place
4. Extensibility - Add new functionality through child classes
5. Framework Design - Build reusable BasePage and BaseTest structures

**Disadvantages:**
1. Tight Coupling - Child classes depend on parent classes
2. Complex Hierarchy - Too many parent-child relationships make code hard to understand
3. Changes in Parent - Changes to parent can affect multiple child classes
4. Overuse - Not every common functionality requires inheritance

**Best Practice:** Use inheritance for genuine is-a relationships. Use composition for has-a relationships or unrelated reusable functionality.

## Interview Questions with Answers

| Q | A |
|---|---|
| What is Inheritance in JS? | Allows one class to acquire properties and methods of another class using extends |
| Why use Inheritance? | Code reusability, maintainability, less duplication, hierarchical relationships |
| Parent vs Child class? | Parent is inherited from; Child inherits from Parent |
| Purpose of extends? | Creates a child class that inherits from a parent class |
| Purpose of super()? | Calls parent class constructor from child class constructor |
| Can super() be used without extends? | No, only in classes that extend another class |
| What is Method Overriding? | Child provides own implementation of a parent method |
| What is Method Overloading? | Same method name, different params - NOT natively supported in JS |
| Does JS support Method Overloading? | No, last definition replaces earlier ones |
| Difference super() vs super.method()? | super() calls constructor; super.method() calls parent method |
| Inheritance in Playwright framework? | BasePage has common methods; pages extend BasePage |
| What is BasePage in POM? | Parent class with common browser operations inherited by all pages |
| Why extend BasePage in pages? | To reuse common methods without duplicating code |
| Disadvantages of Inheritance? | Tight coupling, complex hierarchy, parent changes affect children |
| Inheritance vs Composition? | Inheritance = is-a (extends); Composition = has-a (containing objects) |

## Best Practices

1. Use inheritance only for genuine is-a relationships
2. Keep inheritance hierarchy shallow (max 2-3 levels)
3. Call super() before using this in child constructor
4. Use composition over inheritance for unrelated functionality
5. Document which methods are overridable in parent classes
6. In frameworks, BasePage should contain only common page operations
7. Prefer composition for utility/helper functionality

## Practice Assignments

**Assignment 1 - Animal Inheritance:**
Create parent class Animal (name, age; eat(), sleep()). Create child classes: Dog, Cat, Cow (each with own additional method).

**Assignment 2 - Employee Management:**
Create parent class Employee (name, id, department; displayDetails()). Create child classes: Developer, Tester, Manager (each with own specific method).

**Assignment 3 - Method Overriding:**
Create parent class Vehicle with start() method. Create child classes: Car, Bike, Bus (override start() in each).

**Assignment 4 - Calculator:**
Create Calculator class with add() supporting 1, 2, 3, or multiple numbers using rest parameters.

**Assignment 5 - Playwright Framework:**
Create BasePage, LoginPage, HomePage. BasePage: navigate(), clickElement(), enterText(). LoginPage and HomePage extend BasePage.

## Final Revision

| Topic | Meaning |
|-------|---------|
| OOP | Object-Oriented Programming |
| Inheritance | One class acquires functionality from another class |
| Parent Class | Class whose functionality is inherited |
| Child Class | Class that inherits from another class |
| extends | Used to inherit another class |
| super() | Calls the parent constructor |
| super.method() | Calls a parent class method |
| Method Overriding | Child provides own implementation of a parent method |
| Method Overloading | Same name, different params - not natively supported in JS |
| Code Reusability | Reusing existing code instead of rewriting |

**Remember:**
Inheritance = Code Reusability + Parent-Child Relationship + Extensibility.

**Automation Testing Connection:**
BasePage -> LoginPage / HomePage / DashboardPage.

This is one of the most common practical applications of Inheritance in a Page Object Model automation framework.
