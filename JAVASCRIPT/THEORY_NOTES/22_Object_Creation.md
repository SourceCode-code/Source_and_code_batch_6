# Theory Notes: JavaScript Object Creation & OOP

## Overview
Object-Oriented Programming (OOP) structure in JavaScript. An Object is a descriptive data type used to store data in key-value pairs.

## 1. Object Literal
Creating an object manually by declaring key-value pairs.

```javascript
let user_info = {
    name: "luffy",
    age: 26,
    role: "software engineer"
};

console.log(user_info); // { name: 'luffy', age: 26, role: 'software engineer' }
```

### Adding Methods to Object Literal
```javascript
let person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};
console.log(person.fullName()); // "John Doe" (this = person object)
```

## 2. `this` Keyword
Refers to the object it belongs to. Context varies based on where it's used:

- **In a method**: refers to the owner object
- **Alone**: refers to the global object (window in browsers, global in Node)
- **In a function**: depends on strict mode (undefined in strict, global otherwise)
- **In a constructor**: refers to the newly created instance

```javascript
let person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};
console.log(person.fullName()); // "John Doe"
```

### `this` in Different Contexts
```javascript
// Global context (non-strict mode)
// In browsers: this === window
// In Node: this === global
console.log((function() { return this; })()); // window or global

// Strict mode
"use strict";
console.log((function() { return this; })); // undefined

// In a constructor
function Person(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
}
let person1 = new Person("Alice", "Smith");
console.log(person1.fullName()); // "Alice Smith" (this = person1)
```

## 3. Constructor Function
A special function for creating and initializing objects. When used with the `new` keyword:

1. Creates a new empty object
2. Binds `this` to the new object
3. Executes the function code
4. Returns the new object

```javascript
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
```

### Factory Functions (Alternative to Constructors)
```javascript
function User_Info(name, age, role) {
    return {
        name,
        age,
        role
    };
}

let user_info_1 = User_Info("user_1", 45, "lead");
let user_info_2 = User_Info("user_2", 25, "assistant");

console.log(user_info_1); // { name: 'user_1', age: 45, role: 'lead' }
console.log(user_info_2); // { name: 'user_2', age: 25, role: 'assistant' }
```

## 4. ES6 Class
Introduced in ES6, a class is a blueprint/template to create objects. It defines the behavior of the object and objects represent their parent class.

```javascript
// Why is class important? -> POM (Page Object Modeling) -> Totally based upon classes

// Basic Class Syntax
class User {
    constructor(name, age, role) {
        this.name = name;
        this.age = age;
        this.role = role;
    }
    
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Role: ${this.role}`;
    }
}

let user1 = new User("Alice", 25, "developer");
console.log(user1.getDetails()); // "Name: Alice, Age: 25, Role: developer"
```

### Class with Methods
```javascript
class Calculator {
    add(a, b) {
        return a + b;
    }
    
    subtract(a, b) {
        return a - b;
    }
}

const calc = new Calculator();
console.log(calc.add(5, 3)); // 8
console.log(calc.subtract(5, 3)); // 2
```

## 5. Object Properties & Features

### Property Shorthand
```javascript
let name = "John";
let age = 25;

let user = { name, age };
console.log(user); // { name: 'John', age: 25 }
```

### Computed Property Names
```javascript
let key = "role";
let user = {
    [key]: "admin"
};
console.log(user.role); // "admin"
```

### Delete Operator
```javascript
let user = { name: "John", age: 25 };
delete user.age;
console.log(user); // { name: 'John' }
```

### Checking Properties
```javascript
let user = { name: "John" };
console.log("name" in user); // true
console.log(user.hasOwnProperty("name")); // true
console.log(user.name); // "John"
console.log(user.name || "default"); // "John"
```

---

**Key Takeaways:**
- Objects store data in key-value pairs
- Three ways to create objects: Object Literal, Constructor Function, ES6 Class
- `this` keyword context varies (method, global, constructor, strict mode)
- Constructor functions use `new` keyword to create instances
- ES6 Classes provide cleaner syntax for OOP (essential for Page Object Modeling)
- Factory functions return object literals without requiring `new`
- Classes are fundamental for Page Object Modeling (POM) in test automation
- Use `instanceof` to check if an object was created by a particular constructor
- Classes support inheritance, encapsulation, and polymorphism concepts